const STORAGE_KEY = "qaida_progress_v1";

export const defaultProgress = {
  unlockedLessonIds: ["lesson-1"],
  completedLessonIds: [],
  scores: {}, // lessonId -> { correct, total, date }
  streak: { count: 0, lastActiveDate: null },
  weakLineIds: [], // lines the learner got wrong in quizzes
  darkMode: false,
};

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadProgress() {
  if (!isBrowser()) return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function isLessonUnlocked(progress, lessonId) {
  return progress.unlockedLessonIds.includes(lessonId);
}

export function unlockLesson(progress, lessonId) {
  if (progress.unlockedLessonIds.includes(lessonId)) return progress;
  return {
    ...progress,
    unlockedLessonIds: [...progress.unlockedLessonIds, lessonId],
  };
}

export function recordQuizResult(progress, lessonId, correct, total, wrongLineIds) {
  const today = new Date().toISOString().slice(0, 10);
  const nextStreak = updateStreakValue(progress.streak, today);
  const passed = total > 0 && correct / total >= 0.6;
  return {
    ...progress,
    scores: { ...progress.scores, [lessonId]: { correct, total, date: today } },
    completedLessonIds: passed
      ? Array.from(new Set([...progress.completedLessonIds, lessonId]))
      : progress.completedLessonIds,
    weakLineIds: Array.from(new Set([...progress.weakLineIds, ...wrongLineIds])),
    streak: nextStreak,
  };
}

function updateStreakValue(streak, today) {
  if (streak.lastActiveDate === today) return streak;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const continued = streak.lastActiveDate === yesterday;
  return {
    count: continued ? streak.count + 1 : 1,
    lastActiveDate: today,
  };
}

export function setDarkMode(progress, value) {
  return { ...progress, darkMode: value };
}
