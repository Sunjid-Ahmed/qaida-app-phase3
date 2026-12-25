import { useRouter } from "next/router";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getLessonById, getNextLessonId } from "../../data/qaidaData";
import LinePlayer from "../../components/LinePlayer";
import QuizPlayer from "../../components/QuizPlayer";
import DisplayToggles, { useDisplayPrefs } from "../../components/DisplayToggles";
import {
  loadProgress,
  saveProgress,
  isLessonUnlocked,
  recordQuizResult,
  unlockLesson,
} from "../../lib/syncProgress";
import { useAuth } from "../../components/AuthContext";
import { useAudio } from "../../components/AudioProvider";

export default function LessonPage() {
  const router = useRouter();
  const { id } = router.query;
  const lesson = id ? getLessonById(id) : null;
  const { user } = useAuth();
  const globalAudio = useAudio();

  const [progress, setProgress] = useState(null);
  const [mode, setMode] = useState("lines"); // lines | quiz | result
  const [uploadedAudio, setUploadedAudio] = useState({}); // lineId -> blob url, session only
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [repeatCount, setRepeatCount] = useState(1);
  const [slow, setSlow] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [result, setResult] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const prefs = useDisplayPrefs();

  const audioRef = useRef(null);
  const repeatsLeftRef = useRef(0);
  const queueRef = useRef([]); // word-audio sequence for phrase lines
  const queueIdxRef = useRef(0);
  const autoPlayRef = useRef(false);
  const lessonRef = useRef(null);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    if (lesson) lessonRef.current = lesson;
  }, [lesson]);

  useEffect(() => {
    let active = true;
    loadProgress(user?.id).then((p) => {
      if (active) setProgress(p);
    });
    return () => {
      active = false;
    };
  }, [user?.id]);

  if (!lesson || !progress) return null;

  const unlocked = isLessonUnlocked(progress, lesson.id);
  if (!unlocked) {
    return (
      <div>
        <p>এই পাঠটি এখনো লক করা। আগের পাঠ সম্পন্ন করুন।</p>
        <Link href="/qaida" className="underline text-sm">
          পাঠ তালিকায় ফিরুন
        </Link>
      </div>
    );
  }

  function audioUrlFor(line) {
    return line.audioUrl || uploadedAudio[line.id] || null;
  }

  function handleUpload(lineId, url) {
    setUploadedAudio((m) => ({ ...m, [lineId]: url }));
  }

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

  function toggleLine(index) {
    if (currentIndex === index && togglePauseResume()) return;
    playLine(index);
  }

  function playQueueItem() {
    const url = queueRef.current[queueIdxRef.current];
    if (!url || !audioRef.current) return;
    // Only reset src when it changes — resetting re-buffers and stutters.
    if (audioRef.current.src !== url) audioRef.current.src = url;
    else audioRef.current.currentTime = 0;
    audioRef.current.playbackRate = slow ? 0.7 : 1;
    audioRef.current.play().catch(() => {});
  }

  function playLine(index) {
    const line = lessonRef.current.lines[index];
    const uploaded = uploadedAudio[line.id];
    const urls = uploaded ? [uploaded] : line.audioUrls?.length ? line.audioUrls : line.audioUrl ? [line.audioUrl] : [];
    if (!urls.length || !audioRef.current) return;
    globalAudio.stop(); // never overlap Qaida line audio with recitation
    repeatsLeftRef.current = repeatCount;
    queueRef.current = urls;
    queueIdxRef.current = 0;
    playQueueItem();
    setCurrentIndex(index);
  }

  function handleEnded() {
    // Phrase lines: play the next word recording in the sequence first.
    if (queueIdxRef.current < queueRef.current.length - 1) {
      queueIdxRef.current += 1;
      playQueueItem();
      return;
    }
    setIsPlaying(false);
    repeatsLeftRef.current -= 1;
    if (repeatsLeftRef.current > 0) {
      queueIdxRef.current = 0;
      playQueueItem();
      return;
    }
    if (autoPlayRef.current) {
      const nextIdx = currentIndex + 1;
      if (nextIdx < lessonRef.current.lines.length) {
        setTimeout(() => playLine(nextIdx), 400);
        return;
      }
    }
    setCurrentIndex(-1);
  }

  async function finishQuiz(correct, total, wrongIds) {
    const updated = recordQuizResult(progress, lesson.id, correct, total, wrongIds);
    const passed = total > 0 && correct / total >= 0.6;
    let finalProgress = updated;
    const nextId = getNextLessonId(lesson.id);
    if (passed && nextId) {
      finalProgress = unlockLesson(updated, nextId);
    }
    setProgress(finalProgress);
    await saveProgress(finalProgress, user?.id);
    setResult({ correct, total, passed });
    setMode("result");
  }

  const nextLessonId = getNextLessonId(lesson.id);

  return (
    <div>
      <Link href="/qaida" className="text-xs opacity-60 underline">
        ← পাঠ তালিকা
      </Link>
      <div className="surah-panel">
        <div className="surah-panel-ornament" aria-hidden="true">✦ ✦ ✦</div>
        <h1 className="surah-panel-title">{lesson.titleBn}</h1>
        <svg className="surah-panel-mosque" viewBox="0 0 720 90" preserveAspectRatio="none" aria-hidden="true">
          <path fill="rgba(0,95,71,.55)" d="M0 90 L0 74 L46 74 L46 58 L52 58 L52 44 L56 34 L60 44 L60 58 L66 58 L66 74 L118 74 C118 56 132 48 146 42 L146 34 L150 26 L154 34 L154 42 C168 48 182 56 182 74 L236 74 L236 62 L242 62 L242 40 L247 28 L252 40 L252 62 L258 62 L258 74 L300 74 C300 48 324 34 352 26 L352 16 L360 6 L368 16 L368 26 C396 34 420 48 420 74 L462 74 L462 62 L468 62 L468 40 L473 28 L478 40 L478 62 L484 62 L484 74 L538 74 C538 56 552 48 566 42 L566 34 L570 26 L574 34 L574 42 C588 48 602 56 602 74 L654 74 L654 58 L660 58 L660 44 L664 34 L668 44 L668 58 L674 58 L674 74 L720 74 L720 90 Z" />
          <path fill="rgba(0,95,71,.55)" d="M366 2 a7 7 0 1 0 6 11 a5.6 5.6 0 1 1 -6 -11 Z" />
        </svg>
      </div>
      {lesson.needsReview && (
        <p className="text-xs text-gold mb-4">
          ⚠️ এই পাঠের বাংলা উচ্চারণ ও তাজবীদ নোট এখনো একজন যোগ্য ক্বারী কর্তৃক পর্যালোচিত
          হয়নি। শুদ্ধ তিলাওয়াত শেখার জন্য অডিও ও একজন শিক্ষকের সহায়তা নিন।
        </p>
      )}

      {mode === "lines" && (
        <div className="reader-shell">
          <DisplayToggles prefs={prefs} showMeaningToggle={false}>
          <div className="flex flex-wrap items-center gap-3 text-sm">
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
                if (autoPlay && togglePauseResume()) return;
                const next = !autoPlay;
                setAutoPlay(next);
                if (next) playLine(0);
                else audioRef.current?.pause();
              }}
              className="px-3 py-1 rounded-full border border-teal/40 dark:border-gold-soft/40"
            >
              {autoPlay ? (isPlaying ? "⏸ বিরতি দিন" : "▶ আবার চালান") : "▶ সব লাইন অটো-প্লে করুন"}
            </button>
          </div>
          </DisplayToggles>

          <audio ref={audioRef} onEnded={handleEnded} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} preload="auto" className="hidden" />

          {lesson.lines.map((line, i) => (
            <LinePlayer
              key={line.id}
              line={line}
              hasAudio={!!audioUrlFor(line)}
              isActive={currentIndex === i}
              isPlaying={isPlaying && currentIndex === i}
              isPaused={!isPlaying && currentIndex === i}
              showPronunciation={prefs.showPronunciation}
              onPlay={() => toggleLine(i)}
              onUpload={handleUpload}
            />
          ))}

          <button
            onClick={() => setMode("quiz")}
            className="mt-4 w-full rounded-xl bg-teal text-parchment dark:bg-gold dark:text-ink font-semibold py-3"
          >
            কুইজ শুরু করুন
          </button>
        </div>
      )}

      {mode === "quiz" && <QuizPlayer quiz={lesson.quiz} onFinish={finishQuiz} />}

      {mode === "result" && result && (
        <div className="text-center rounded-xl border border-teal/30 dark:border-gold-soft/30 p-6">
          <div className="text-2xl mb-2">{result.passed ? "🎉" : "🙂"}</div>
          <div className="font-semibold mb-1">
            স্কোর: {result.correct}/{result.total}
          </div>
          <p className="text-sm opacity-70 mb-4">
            {result.passed
              ? "চমৎকার! পরবর্তী পাঠ আনলক হয়েছে।"
              : "আরেকটু অনুশীলন দরকার — আবার চেষ্টা করুন।"}
          </p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => {
                setMode("lines");
                setResult(null);
              }}
              className="px-4 py-2 rounded-full border border-teal/40 dark:border-gold-soft/40 text-sm"
            >
              পুনরায় অনুশীলন
            </button>
            {result.passed && nextLessonId && (
              <Link
                href={`/qaida/${nextLessonId}`}
                className="px-4 py-2 rounded-full bg-teal text-parchment dark:bg-gold dark:text-ink text-sm"
              >
                পরবর্তী পাঠ →
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
