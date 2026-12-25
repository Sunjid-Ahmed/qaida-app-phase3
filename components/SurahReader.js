import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  fetchChapterVerses,
  fetchTajweedBySurah,
  fetchChapterAudioWithSegments,
} from "../lib/quranApi";
import AyahRow from "./AyahRow";
import AttributionFooter from "./AttributionFooter";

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

  const audioRef = useRef(null);
  const repeatsLeftRef = useRef(0);
  const autoPlayRef = useRef(false);
  const stopAtMsRef = useRef(null);
  const versesRef = useRef(null);
  const audioDataRef = useRef(null);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    if (!chapterNumber) return;
    let active = true;
    setVerses(null);
    setError(null);
    Promise.all([
      fetchChapterVerses(chapterNumber),
      fetchTajweedBySurah(chapterNumber),
      fetchChapterAudioWithSegments(chapterNumber),
    ])
      .then(([v, tajweed, audio]) => {
        if (!active) return;
        const filtered = ayahRange
          ? v.filter((a) => a.verseNumber >= ayahRange.start && a.verseNumber <= ayahRange.end)
          : v;
        setVerses(filtered);
        versesRef.current = filtered;
        setTajweedMap(tajweed);
        setAudioData(audio);
        audioDataRef.current = audio;
      })
      .catch((err) => {
        if (active) setError(err.message || "ডেটা লোড করা যায়নি");
      });
    return () => {
      active = false;
    };
  }, [chapterNumber]);

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio || !currentVerseKey) return;
    const nowMs = audio.currentTime * 1000;
    const verseAudio = audioDataRef.current?.byVerseKey[currentVerseKey];
    if (!verseAudio) return;

    const seg = verseAudio.segments.find((s) => nowMs >= s[1] && nowMs < s[2]);
    setActiveWordIndex(seg ? seg[0] : null);

    if (stopAtMsRef.current != null && nowMs >= stopAtMsRef.current) {
      audio.pause();
    }
  }

  function playRange(startMs, endMs) {
    const audio = audioRef.current;
    if (!audio || !audioDataRef.current) return;
    audio.src = audioDataRef.current.audioUrl;
    audio.playbackRate = slow ? 0.7 : 1;
    audio.currentTime = startMs / 1000;
    stopAtMsRef.current = endMs;
    audio.play();
  }

  function playAyah(verseKey) {
    const verseAudio = audioDataRef.current?.byVerseKey[verseKey];
    if (!verseAudio) return;
    repeatsLeftRef.current = repeatCount;
    setCurrentVerseKey(verseKey);
    playRange(verseAudio.startMs, verseAudio.endMs);
  }

  function playWord(verseKey, wordPosition) {
    const verseAudio = audioDataRef.current?.byVerseKey[verseKey];
    const seg = verseAudio?.segments.find((s) => s[0] === wordPosition);
    if (!seg) return;
    repeatsLeftRef.current = 1;
    setCurrentVerseKey(verseKey);
    playRange(seg[1], seg[2]);
  }

  function handlePause() {
    const audio = audioRef.current;
    if (!audio || !currentVerseKey) return;
    const verseAudio = audioDataRef.current?.byVerseKey[currentVerseKey];
    if (!verseAudio) return;
    const reachedStop =
      stopAtMsRef.current != null && audio.currentTime * 1000 >= stopAtMsRef.current - 30;
    if (!reachedStop) return; // user-initiated pause elsewhere

    repeatsLeftRef.current -= 1;
    if (repeatsLeftRef.current > 0) {
      playRange(verseAudio.startMs, verseAudio.endMs);
      return;
    }
    if (autoPlayRef.current) {
      const list = versesRef.current || [];
      const idx = list.findIndex((v) => v.verseKey === currentVerseKey);
      const next = list[idx + 1];
      if (next) {
        setTimeout(() => {
          repeatsLeftRef.current = repeatCount;
          playAyah(next.verseKey);
        }, 400);
        return;
      }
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
          বাংলা অনুবাদ: মুহিউদ্দীন খান · শব্দভিত্তিক বাংলা অর্থ এখনো একটি
          ভেরিফাইড উৎস থেকে যুক্ত করা হয়নি — পুরো আয়াতের অনুবাদ নিচে দেখানো হচ্ছে।
        </p>
      )}

      {error && (
        <p className="text-sm text-red-500 mb-4">
          ডেটা লোড করতে সমস্যা হয়েছে: {error}. ইন্টারনেট সংযোগ পরীক্ষা করুন ও
          পেজ রিফ্রেশ করুন।
        </p>
      )}

      {!verses && !error && <p className="text-sm opacity-70">লোড হচ্ছে...</p>}

      {verses && (
        <>
          <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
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
                const next = !autoPlay;
                setAutoPlay(next);
                if (next && verses[0]) {
                  repeatsLeftRef.current = repeatCount;
                  playAyah(verses[0].verseKey);
                }
              }}
              className="px-3 py-1 rounded-full border border-teal/40 dark:border-gold-soft/40"
            >
              {autoPlay ? "⏸ অটো-প্লে থামান" : "▶ পুরো সূরা অটো-প্লে করুন"}
            </button>
          </div>

          <audio
            ref={audioRef}
            onTimeUpdate={handleTimeUpdate}
            onPause={handlePause}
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
              onPlayAyah={() => {
                repeatsLeftRef.current = repeatCount;
                playAyah(ayah.verseKey);
              }}
              onPlayWord={(pos) => playWord(ayah.verseKey, pos)}
            />
          ))}

          <AttributionFooter />
        </>
      )}
    </div>
  );
}
