import { supabase, isSupabaseConfigured } from "./supabaseClient";
import * as local from "./progress";

export async function signInWithEmail(email) {
  if (!isSupabaseConfigured) throw new Error("Supabase env vars not set");
  return supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined } });
}

export async function signOut() {
  if (isSupabaseConfigured) await supabase.auth.signOut();
}

function rowToProgress(row) {
  return {
    unlockedLessonIds: row.unlocked_lesson_ids ?? ["lesson-1"],
    completedLessonIds: row.completed_lesson_ids ?? [],
    scores: row.scores ?? {},
    weakLineIds: row.weak_line_ids ?? [],
    streak: { count: row.streak_count ?? 0, lastActiveDate: row.streak_last_active ?? null },
    darkMode: !!row.dark_mode,
  };
}

function progressToRow(userId, progress) {
  return {
    user_id: userId,
    unlocked_lesson_ids: progress.unlockedLessonIds,
    completed_lesson_ids: progress.completedLessonIds,
    scores: progress.scores,
    weak_line_ids: progress.weakLineIds,
    streak_count: progress.streak.count,
    streak_last_active: progress.streak.lastActiveDate,
    dark_mode: progress.darkMode,
    updated_at: new Date().toISOString(),
  };
}

// userId: pass the signed-in user's id, or null/undefined for guest/local mode.
export async function loadProgress(userId) {
  if (isSupabaseConfigured && userId) {
    const { data, error } = await supabase
      .from("user_progress")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    if (!error && data) return rowToProgress(data);
    const fresh = { ...local.defaultProgress };
    await supabase.from("user_progress").upsert(progressToRow(userId, fresh));
    return fresh;
  }
  return local.loadProgress();
}

export async function saveProgress(progress, userId) {
  if (isSupabaseConfigured && userId) {
    await supabase.from("user_progress").upsert(progressToRow(userId, progress));
    return;
  }
  local.saveProgress(progress);
}

export const {
  isLessonUnlocked,
  unlockLesson,
  recordQuizResult,
  setDarkMode,
} = local;
