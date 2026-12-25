import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

// Global recitation player.
//
// One shared <audio> element lives here, above the page tree (wired in
// pages/_app.js around Layout), so playback survives route changes:
// start a surah, go back to the dashboard, and the mini player in the
// header keeps showing the surah/ayah with play/pause while auto-play
// advances ayah by ayah.
//
// SurahReader hands over a "queue" when the user presses play:
//   { queueId, chapterNumber, titleBn, returnHref,
//     items: [{ verseKey, verseNumber, url, startMs, segments,
//               words: [{ position, audioUrl }] }] }
// The provider owns repeat / slow / auto-play so the reader controls and
// the mini player always stay in sync.
//
// Stutter fix preserved: per-ayah mp3 files, src only touched when it
// actually changes, next ayah preloaded, instant pause/resume on the
// same element (never reset src/currentTime on resume).

const AudioContext = createContext(null);

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used inside <AudioProvider>");
  return ctx;
}

export function toBnDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
}

export function AudioProvider({ children }) {
  const [now, setNow] = useState(null); // {queueId, chapterNumber, titleBn, returnHref, verseKey, verseNumber, index, total, mode, activeWordIndex}
  const [isPlaying, setIsPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeatCount, setRepeatCount] = useState(1);
  const [slow, setSlow] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const audioRef = useRef(null);
  const queueRef = useRef(null);
  const nowRef = useRef(null);
  const repeatsLeftRef = useRef(0);
  const repeatCountRef = useRef(1);
  const slowRef = useRef(false);
  const autoPlayRef = useRef(false);
  const preloadRef = useRef(null);

  useEffect(() => { nowRef.current = now; }, [now]);
  useEffect(() => { repeatCountRef.current = repeatCount; }, [repeatCount]);
  useEffect(() => { autoPlayRef.current = autoPlay; }, [autoPlay]);
  useEffect(() => {
    slowRef.current = slow;
    if (audioRef.current) audioRef.current.playbackRate = slow ? 0.7 : 1;
  }, [slow]);

  const preload = useCallback((url) => {
    if (!url || typeof Audio === "undefined") return;
    if (preloadRef.current?.src === url) return;
    const a = new Audio();
    a.preload = "auto";
    a.src = url;
    preloadRef.current = a;
  }, []);

  const playUrl = useCallback((url) => {
    const audio = audioRef.current;
    if (!audio || !url) return;
    if (audio.src !== url) audio.src = url;
    else audio.currentTime = 0;
    audio.playbackRate = slowRef.current ? 0.7 : 1;
    audio.play().catch(() => {});
  }, []);

  const playItemAt = useCallback((queue, index) => {
    const item = queue?.items?.[index];
    if (!item?.url) return false;
    queueRef.current = queue;
    repeatsLeftRef.current = repeatCountRef.current;
    setEnded(false);
    setNow({
      queueId: queue.queueId,
      chapterNumber: queue.chapterNumber,
      titleBn: queue.titleBn,
      returnHref: queue.returnHref,
      verseKey: item.verseKey,
      verseNumber: item.verseNumber,
      index,
      total: queue.items.length,
      mode: "ayah",
      activeWordIndex: null,
    });
    playUrl(item.url);
    preload(queue.items[index + 1]?.url);
    return true;
  }, [playUrl, preload]);

  const playAyah = useCallback((queue, verseKey) => {
    const index = queue?.items?.findIndex((i) => i.verseKey === verseKey);
    if (index == null || index < 0) return;
    playItemAt(queue, index);
  }, [playItemAt]);

  const playWord = useCallback((queue, verseKey, wordPosition) => {
    const index = queue?.items?.findIndex((i) => i.verseKey === verseKey);
    const item = queue?.items?.[index];
    const word = item?.words?.find((w) => w.position === wordPosition);
    if (!item || !word?.audioUrl) return;
    queueRef.current = queue;
    repeatsLeftRef.current = 1;
    setEnded(false);
    setNow({
      queueId: queue.queueId,
      chapterNumber: queue.chapterNumber,
      titleBn: queue.titleBn,
      returnHref: queue.returnHref,
      verseKey: item.verseKey,
      verseNumber: item.verseNumber,
      index,
      total: queue.items.length,
      mode: "word",
      activeWordIndex: wordPosition,
    });
    playUrl(word.audioUrl);
  }, [playUrl]);

  // Instant pause/resume: same element, never touch src/currentTime.
  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    const current = nowRef.current;
    if (!audio || !current) return false;
    if (!audio.paused) { audio.pause(); return true; }
    if (audio.src && audio.currentTime > 0 && !audio.ended) {
      audio.playbackRate = slowRef.current ? 0.7 : 1;
      audio.play().catch(() => {});
      return true;
    }
    // Ended (or never started): restart the current ayah.
    if (queueRef.current) return playItemAt(queueRef.current, current.index);
    return false;
  }, [playItemAt]);

  const toggleAyah = useCallback((queue, verseKey) => {
    const current = nowRef.current;
    if (
      current?.queueId === queue.queueId &&
      current.verseKey === verseKey &&
      current.mode === "ayah" &&
      togglePlayPause()
    ) return;
    playAyah(queue, verseKey);
  }, [playAyah, togglePlayPause]);

  const next = useCallback(() => {
    const current = nowRef.current;
    if (!current || !queueRef.current) return;
    playItemAt(queueRef.current, current.index + 1);
  }, [playItemAt]);

  const prev = useCallback(() => {
    const current = nowRef.current;
    if (!current || !queueRef.current) return;
    playItemAt(queueRef.current, Math.max(0, current.index - 1));
  }, [playItemAt]);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    queueRef.current = null;
    setNow(null);
    setIsPlaying(false);
    setEnded(false);
    setCurrentTime(0);
    setDuration(0);
    setAutoPlay(false);
  }, []);

  // Reader title (Bangla surah name) can arrive after playback starts.
  const updateTitle = useCallback((queueId, titleBn) => {
    if (!titleBn) return;
    if (queueRef.current?.queueId === queueId) queueRef.current = { ...queueRef.current, titleBn };
    setNow((n) => (n?.queueId === queueId && n.titleBn !== titleBn ? { ...n, titleBn } : n));
  }, []);

  const startAutoPlay = useCallback((queue) => {
    setAutoPlay(true);
    autoPlayRef.current = true;
    playItemAt(queue, 0);
  }, [playItemAt]);

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime || 0);
    if (Number.isFinite(audio.duration)) setDuration(audio.duration || 0);
    const current = nowRef.current;
    if (!current || current.mode !== "ayah") return;
    const item = queueRef.current?.items?.[current.index];
    if (!item?.segments?.length) return;
    // Segments are chapter-file ms; the per-ayah file starts at verse start.
    const nowMs = (item.startMs || 0) + audio.currentTime * 1000;
    const seg = item.segments.find((s) => nowMs >= s[1] && nowMs < s[2]);
    const wordIndex = seg ? seg[0] : null;
    if (wordIndex !== current.activeWordIndex) {
      setNow((n) => (n ? { ...n, activeWordIndex: wordIndex } : n));
    }
  }

  function handleEnded() {
    const current = nowRef.current;
    const queue = queueRef.current;
    setIsPlaying(false);
    if (!current || !queue) return;
    if (current.mode === "word") {
      setEnded(true);
      setNow((n) => (n ? { ...n, activeWordIndex: null } : n));
      return;
    }
    repeatsLeftRef.current -= 1;
    if (repeatsLeftRef.current > 0) {
      playUrl(queue.items[current.index]?.url); // same src, no re-buffer
      return;
    }
    if (autoPlayRef.current && playItemAt(queue, current.index + 1)) return;
    if (autoPlayRef.current) {
      setAutoPlay(false);
      autoPlayRef.current = false;
    }
    setEnded(true);
    setNow((n) => (n ? { ...n, activeWordIndex: null } : n));
  }

  // Space = pause/resume anywhere in the app.
  useEffect(() => {
    function onKey(e) {
      if (e.code !== "Space") return;
      const tag = e.target?.tagName;
      if (["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(tag)) return;
      if (togglePlayPause()) e.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePlayPause]);

  // Lock-screen / OS media controls.
  useEffect(() => {
    if (!now || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: `${now.titleBn || `সূরা ${now.chapterNumber}`} — আয়াত ${toBnDigits(now.verseNumber)}`,
        artist: "কুরআন শিক্ষা",
      });
      navigator.mediaSession.setActionHandler("play", () => togglePlayPause());
      navigator.mediaSession.setActionHandler("pause", () => togglePlayPause());
      navigator.mediaSession.setActionHandler("nexttrack", () => next());
      navigator.mediaSession.setActionHandler("previoustrack", () => prev());
    } catch {}
  }, [now?.verseKey, now?.titleBn, togglePlayPause, next, prev]);

  const value = {
    now, isPlaying, ended, currentTime, duration,
    repeatCount, setRepeatCount,
    slow, setSlow,
    autoPlay, setAutoPlay, startAutoPlay,
    playAyah, playWord, toggleAyah, togglePlayPause,
    next, prev, stop, updateTitle, preload,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={handleEnded}
        onPlay={() => { setIsPlaying(true); setEnded(false); }}
        onPause={() => setIsPlaying(false)}
        preload="auto"
        className="hidden"
      />
    </AudioContext.Provider>
  );
}
