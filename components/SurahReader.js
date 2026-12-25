import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  fetchChapterVerses,
  fetchTajweedBySurah,
  fetchChapterAudioWithSegments,
  fetchAyahAudio,
} from "../lib/quranApi";
import AyahRow from "./AyahRow";
import AttributionFooter from "./AttributionFooter";
import DisplayToggles, { useDisplayPrefs } from "./DisplayToggles";

export default function SurahReader({
  chapterNumber,
  nameBn,
  backHref,
  backLabel,
  ayahRange, // optional { start, end } (1-based, inclusive) — used by the Juz view
  hideIntro, // suppress the translator-note paragraph (for repeated sections on a Juz page)
  hideTitle, // suppress the <h1> (Juz page renders its own heading per section)
}) {
  const [verses, setVerses] = useState(null);
  const [tajweedMap, setTajweedMap] = useState({});
  const [audioData, setAudioData] = useState(null);
  const [error, setError] = useState(null);
  const [scriptMode, setScriptMode] = useState("indopak"); // indopak | tajweed

  const [currentVerseKey, setCurrentVerseKey] = useState(null);
  const [activeWordIndex, setActiveWordIndex] = useState(null);
  const [repeatCount, setRepeatCount] = useState(1);
  const [slow, setSlow] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const prefs = useDisplayPrefs();

  const audioRef = useRef(null);
  const repeatsLeftRef = useRef(0);
  const autoPlayRef = useRef(false);
  const versesRef = useRef(null);
  const audioDataRef = useRef(null);
  const ayahAudioRef = useRef({});
  const modeRef = useRef(null); // 'ayah' | 'word'
  const preloadRef = useRef(null);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = slow ? 0.7 : 1;
  }, [slow]);

  useEffect(() => {
    function onKey(e) {
      if (e.code !== "Space") return;
      const tag = e.target?.tagName;
      if (["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(tag)) return;
      if (togglePauseResume()) e.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!chapterNumber) return;
    let active = true;
    setVerses(null);
    setError(null);
    Promise.all([
      fetchChapterVerses(chapterNumber),
      fetchTajweedBySurah(chapterNumber),
      fetchChapterAudioWithSegments(chapterNumber).catch(() => null), // timing only
      fetchAyahAudio(chapterNumber),
    ])
      .then(([v, tajweed, audio, ayahAudio]) => {
        if (!active) return;
        const filtered = ayahRange
          ? v.filter((a) => a.verseNumber >= ayahRange.start && a.verseNumber <= ayahRange.end)
          : v;
        setVerses(filtered);
        versesRef.current = filtered;
        setTajweedMap(tajweed);
        setAudioData(audio);
        audioDataRef.current = audio;
        ayahAudioRef.current = ayahAudio;
        preloadAyah(filtered[0]?.verseKey);
      })
      .catch((err) => {
        if (active) setError(err.message || "ডেটা লোড করা যায়নি");
      });
    return () => {
      active = false;
    };
  }, [chapterNumber]);

  // Preload an ayah mp3 in background so play starts instantly.
  function preloadAyah(verseKey) {
    const url = verseKey && ayahAudioRef.current[verseKey];
    if (!url || typeof Audio === "undefined") return;
    if (preloadRef.current?.src === url) return;
    const a = new Audio();
    a.preload = "auto";
    a.src = url;
    preloadRef.current = a;
  }

  // Single shared <audio>: only touch src when it actually changes.
  // (Resetting src to the big chapter mp3 on every play/seek was the
  // stutter cause — browser re-buffered from scratch each time.)
  function playUrl(url) {
    const audio = audioRef.current;
    if (!audio || !url) return;
    if (audio.src !== url) audio.src = url;
    else audio.currentTime = 0;
    audio.playbackRate = slow ? 0.7 : 1;
    audio.play().catch(() => {});
  }

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio || !currentVerseKey || modeRef.current !== "ayah") return;
    const verseAudio = audioDataRef.current?.byVerseKey[currentVerseKey];
    if (!verseAudio?.segments?.length) return;
    // segments are chapter-file ms; per-ayah file starts at verse start
    const nowMs = verseAudio.startMs + audio.currentTime * 1000;
    const seg = verseAudio.segments.find((s) => nowMs >= s[1] && nowMs < s[2]);
    setActiveWordIndex(seg ? seg[0] : null);
  }

  function playAyah(verseKey) {
    const url = ayahAudioRef.current[verseKey];
    if (!url) return;
    modeRef.current = "ayah";
    setCurrentVerseKey(verseKey);
    setActiveWordIndex(null);
    playUrl(url);
    const list = versesRef.current || [];
    const idx = list.findIndex((v) => v.verseKey === verseKey);
    preloadAyah(list[idx + 1]?.verseKey);
  }

  function playWord(verseKey, wordPosition) {
    const verse = (versesRef.current || []).find((v) => v.verseKey === verseKey);
    const word = verse?.words.find((w) => w.position === wordPosition);
    if (!word?.audioUrl) return;
    modeRef.current = "word";
    repeatsLeftRef.current = 1;
    setCurrentVerseKey(verseKey);
    setActiveWordIndex(wordPosition);
    playUrl(word.audioUrl);
  }

  // Instant pause/resume: same element, never touch src/currentTime.
  function togglePauseResume() {
    const audio = audioRef.current;
    if (!audio || !audio.src) return false;
    if (!audio.paused) { audio.pause(); return true; }
    if (audio.currentTime > 0 && !audio.ended) {
      audio.playbackRate = slow ? 0.7 : 1;
      audio.play().catch(() => {});
      return true;
    }
    return false;
  }

  function toggleAyah(verseKey) {
    if (currentVerseKey === verseKey && modeRef.current === "ayah" && togglePauseResume()) return;
    repeatsLeftRef.current = repeatCount;
    playAyah(verseKey);
  }

  function handleEnded() {
    setIsPlaying(false);
    if (modeRef.current === "word") {
      setActiveWordIndex(null);
      return;
    }
    repeatsLeftRef.current -= 1;
    if (repeatsLeftRef.current > 0 && currentVerseKey) {
      playUrl(ayahAudioRef.current[currentVerseKey]); // same src, no re-buffer
      return;
    }
    if (autoPlayRef.current) {
      const list = versesRef.current || [];
      const idx = list.findIndex((v) => v.verseKey === currentVerseKey);
      const next = list[idx + 1];
      if (next) {
        repeatsLeftRef.current = repeatCount;
        playAyah(next.verseKey);
        return;
      }
      setAutoPlay(false);
    }
    setActiveWordIndex(null);
  }

  return (
    <div>
      {backHref && (
        <Link href={backHref} className="text-xs opacity-60 underline">
          ← {backLabel || "তালিকা"}
        </Link>
      )}
      {!hideTitle && (
        <h1 className="text-xl font-semibold mt-1 mb-1">{nameBn || `সূরা ${chapterNumber}`}</h1>
      )}
      {!hideIntro && (
        <p className="text-xs opacity-60 mb-3">
          বাংলা অনুবাদ: মুহিউদ্দীন খান · প্রতিটি শব্দের নিচে বাংলা উচ্চারণ ও অর্থ দেওয়া আছে।
          উচ্চারণ শুধু সহায়ক (needs review) — সঠিক উচ্চারণ অডিও শুনে শিখুন।
        </p>
      )}

      {error && (
        <p className="text-sm text-red-500 mb-4">
          ডেটা লোড করতে সমস্যা হয়েছে: {error}. ইন্টারনেট সংযোগ পরীক্ষা করুন ও
          পেজ রিফ্রেশ করুন।
        </p>
      )}

      {!verses && !error && <div className="skeleton-list" aria-label="লোড হচ্ছে"><div className="skeleton-card"/><div className="skeleton-card"/><div className="skeleton-card"/></div>}

      {verses && (
        <>
          <DisplayToggles prefs={prefs}>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <label className="flex items-center gap-1">
              স্ক্রিপ্ট:
              <select
                value={scriptMode}
                onChange={(e) => setScriptMode(e.target.value)}
                className="border rounded px-2 py-1 bg-transparent"
              >
                <option value="indopak">ইন্দোপাক</option>
                <option value="tajweed">তাজবীদ (রঙিন, উসমানী স্ক্রিপ্ট)</option>
              </select>
            </label>
            <label className="flex items-center gap-1">
              পুনরাবৃত্তি:
              <select
                value={repeatCount}
                onChange={(e) => setRepeatCount(Number(e.target.value))}
                className="border rounded px-2 py-1 bg-transparent"
              >
                <option value={1}>১ বার</option>
                <option value={3}>৩ বার</option>
                <option value={5}>৫ বার</option>
                <option value={10}>১০ বার</option>
              </select>
            </label>
            <label className="flex items-center gap-1">
              <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} />
              ধীর গতি
            </label>
            <button
              onClick={() => {
                if (autoPlay && togglePauseResume()) return; // pause/resume in place
                const next = !autoPlay;
                setAutoPlay(next);
                if (next && verses[0]) {
                  repeatsLeftRef.current = repeatCount;
                  playAyah(verses[0].verseKey);
                } else if (!next) {
                  audioRef.current?.pause();
                }
              }}
              className="px-3 py-1 rounded-full border border-teal/40 dark:border-gold-soft/40"
            >
              {autoPlay ? (isPlaying ? "⏸ বিরতি দিন" : "▶ আবার চালান") : "▶ পুরো সূরা অটো-প্লে করুন"}
            </button>
          </div>
          </DisplayToggles>

          <audio
            ref={audioRef}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleEnded}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            preload="auto"
            className="hidden"
          />

          {verses.map((ayah) => (
            <AyahRow
              key={ayah.verseKey}
              ayah={ayah}
              tajweedHtml={tajweedMap[ayah.verseKey]}
              scriptMode={scriptMode}
              isActiveAyah={currentVerseKey === ayah.verseKey}
              activeWordIndex={activeWordIndex}
              showPronunciation={prefs.showPronunciation}
              showMeaning={prefs.showMeaning}
              isPlaying={isPlaying && currentVerseKey === ayah.verseKey}
              isPaused={!isPlaying && currentVerseKey === ayah.verseKey}
              onPlayAyah={() => toggleAyah(ayah.verseKey)}
              onPlayWord={(pos) => playWord(ayah.verseKey, pos)}
            />
          ))}

          <AttributionFooter />
        </>
      )}
    </div>
  );
}
