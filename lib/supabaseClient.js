import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

// If you haven't created a Supabase project yet (see README_BN.md Phase 2
// section), this stays null and the app automatically falls back to
// localStorage via lib/db.js — nothing breaks, you just don't get
// cross-device sync or login until you add the keys.
export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null;
