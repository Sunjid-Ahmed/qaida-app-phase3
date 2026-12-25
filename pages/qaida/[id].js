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

  function playLine(index) {
    const line = lessonRef.current.lines[index];
    const url = audioUrlFor(line);
    if (!url || !audioRef.current) return;
    globalAudio.stop(); // never overlap Qaida line audio with recitation
    repeatsLeftRef.current = repeatCount;
    // Only reset src when it changes — resetting re-buffers and stutters.
    if (audioRef.current.src !== url) audioRef.current.src = url;
    else audioRef.current.currentTime = 0;
    audioRef.current.playbackRate = slow ? 0.7 : 1;
    audioRef.current.play().catch(() => {});
    setCurrentIndex(index);
  }

  function handleEnded() {
    setIsPlaying(false);
    repeatsLeftRef.current -= 1;
    if (repeatsLeftRef.current > 0) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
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
      <h1 className="text-xl font-semibold mt-1 mb-1">{lesson.titleBn}</h1>
      {lesson.needsReview && (
        <p className="text-xs text-gold mb-4">
          ⚠️ এই পাঠের বাংলা উচ্চারণ ও তাজবীদ নোট এখনো একজন যোগ্য ক্বারী কর্তৃক পর্যালোচিত
          হয়নি। শুদ্ধ তিলাওয়াত শেখার জন্য অডিও ও একজন শিক্ষকের সহায়তা নিন।
        </p>
      )}

      {mode === "lines" && (
        <>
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
        </>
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
