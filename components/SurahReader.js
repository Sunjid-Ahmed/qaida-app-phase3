import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  fetchChapterVerses,
  fetchTajweedBySurah,
  fetchChapterAudioWithSegments,
  fetchAyahAudio,
} from "../lib/quranApi";
import AyahRow from "./AyahRow";
import AttributionFooter from "./AttributionFooter";
import DisplayToggles, { useDisplayPrefs } from "./DisplayToggles";
import { useAudio } from "./AudioProvider";

// Playback itself lives in the global AudioProvider (single <audio>
// element above the page tree), so a surah keeps playing — with the top
// mini player visible — when the user navigates to the dashboard or any
// other page. This reader only builds the queue, mirrors the shared
// state (repeat / slow / auto-play controls stay in sync with the mini
// player), and auto-scrolls the active ayah into view line by line.

export default function SurahReader({
  chapterNumber,
  nameBn,
  backHref,
  backLabel,
  ayahRange, // optional { start, end } (1-based, inclusive) — used by the Juz view
  hideIntro, // suppress the translator-note paragraph (for repeated sections on a Juz page)
  hideTitle, // suppress the <h1> (Juz page renders its own heading per section)
}) {
  const router = useRouter();
  const audio = useAudio();
  const [verses, setVerses] = useState(null);
  const [tajweedMap, setTajweedMap] = useState({});
  const [ayahAudio, setAyahAudio] = useState({});
  const [segments, setSegments] = useState({});
  const [error, setError] = useState(null);
  const [scriptMode, setScriptMode] = useState("indopak"); // indopak | tajweed
  const prefs = useDisplayPrefs();

  const returnHref = router.asPath.split("#")[0];
  const queueId = `${returnHref}|${chapterNumber}|${ayahRange ? `${ayahRange.start}-${ayahRange.end}` : "full"}`;

  const queue = useMemo(() => {
    if (!verses) return null;
    return {
      queueId,
      chapterNumber,
      titleBn: nameBn || `সূরা ${chapterNumber}`,
      returnHref,
      items: verses.map((v) => ({
        verseKey: v.verseKey,
        verseNumber: v.verseNumber,
        url: ayahAudio[v.verseKey] || null,
        startMs: segments[v.verseKey]?.startMs || 0,
        segments: segments[v.verseKey]?.segments || [],
        words: v.words,
      })),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verses, ayahAudio, segments, queueId, chapterNumber, returnHref]);

  const isThisQueue = audio.now?.queueId === queueId;
  const currentVerseKey = isThisQueue ? audio.now.verseKey : null;
  const activeWordIndex = isThisQueue ? audio.now.activeWordIndex : null;
  const isPlaying = isThisQueue && audio.isPlaying;

  // Bangla name can arrive after playback started — keep mini player fresh.
  useEffect(() => {
    if (nameBn) audio.updateTitle(queueId, nameBn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nameBn, queueId]);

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
      .then(([v, tajweed, chapterAudio, ayahAudioMap]) => {
        if (!active) return;
        const filtered = ayahRange
          ? v.filter((a) => a.verseNumber >= ayahRange.start && a.verseNumber <= ayahRange.end)
          : v;
        setVerses(filtered);
        setTajweedMap(tajweed);
        setSegments(chapterAudio?.byVerseKey || {});
        setAyahAudio(ayahAudioMap);
        audio.preload(ayahAudioMap[filtered[0]?.verseKey]);
      })
      .catch((err) => {
        if (active) setError(err.message || "ডেটা লোড করা যায়নি");
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterNumber]);

  // ---- Auto line-wise scroll -------------------------------------------
  // While this surah plays, keep the active ayah centred. A manual scroll
  // (wheel / touch / scroll keys) pauses auto-scroll for 5 seconds so the
  // page never fights the reader. Reduced-motion gets an instant jump.
  const manualScrollUntilRef = useRef(0);
  const scrolledForRef = useRef(null);

  useEffect(() => {
    function markManual() {
      manualScrollUntilRef.current = Date.now() + 5000;
    }
    function onKey(e) {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(e.key)) markManual();
    }
    window.addEventListener("wheel", markManual, { passive: true });
    window.addEventListener("touchmove", markManual, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", markManual);
      window.removeEventListener("touchmove", markManual);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!verses || !currentVerseKey || !isPlaying) return;
    if (Date.now() < manualScrollUntilRef.current) return;
    const el = document.getElementById(`ayah-${currentVerseKey}`);
    if (!el) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }, [verses, currentVerseKey, isPlaying]);

  // Returning to the reader mid-playback (or via mini-player title link
  // #ayah-2:5): jump straight to the active / linked ayah once loaded.
  useEffect(() => {
    if (!verses) return;
    const hashKey = window.location.hash.replace("#ayah-", "");
    const targetKey =
      (hashKey && verses.some((v) => v.verseKey === hashKey) && hashKey) ||
      (isThisQueue && currentVerseKey) ||
      null;
    if (!targetKey || scrolledForRef.current === targetKey) return;
    scrolledForRef.current = targetKey;
    const el = document.getElementById(`ayah-${targetKey}`);
    if (!el) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    // Small delay so layout/toolbar heights settle before centring.
    setTimeout(() => el.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" }), 60);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verses]);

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

      {verses && queue && (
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
                value={audio.repeatCount}
                onChange={(e) => audio.setRepeatCount(Number(e.target.value))}
                className="border rounded px-2 py-1 bg-transparent"
              >
                <option value={1}>১ বার</option>
                <option value={3}>৩ বার</option>
                <option value={5}>৫ বার</option>
                <option value={10}>১০ বার</option>
              </select>
            </label>
            <label className="flex items-center gap-1">
              <input type="checkbox" checked={audio.slow} onChange={(e) => audio.setSlow(e.target.checked)} />
              ধীর গতি
            </label>
            <button
              onClick={() => {
                if (isThisQueue && audio.autoPlay) {
                  audio.togglePlayPause(); // pause/resume in place
                  return;
                }
                audio.startAutoPlay(queue);
              }}
              className="px-3 py-1 rounded-full border border-teal/40 dark:border-gold-soft/40"
            >
              {isThisQueue && audio.autoPlay
                ? isPlaying ? "⏸ বিরতি দিন" : "▶ আবার চালান"
                : "▶ পুরো সূরা অটো-প্লে করুন"}
            </button>
          </div>
          </DisplayToggles>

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
              isPaused={!isPlaying && currentVerseKey === ayah.verseKey && !audio.ended}
              onPlayAyah={() => audio.toggleAyah(queue, ayah.verseKey)}
              onPlayWord={(pos) => audio.playWord(queue, ayah.verseKey, pos)}
            />
          ))}

          <AttributionFooter />
        </>
      )}
    </div>
  );
}
