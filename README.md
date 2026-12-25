# Qaida App — Quran Reading for Bangla Beginners

Bangla-interface website to learn Quran reading step by step: **Qaida → Amma Para (Juz 30) → Full Quran**.

**Live:** https://qaida-app-phase3.vercel.app

## Features
- Qaida lessons (letters, harakat, tanween, sukoon, madd, tashdeed, basic tajweed) with quizzes and lesson unlocking
- Amma Para and full Quran reader (by surah and by para/juz)
- IndoPak Arabic text, Bangla translation, per-ayah audio, repeat/slow/auto-play, word tap-to-hear, tajweed colour coding
- Progress, streak and bookmarks; optional Supabase magic-link sign-in with progress sync
- Dark mode, mobile-friendly

## Data sources
Quran text, translation and audio are loaded live from verified APIs (Quran.com / AlQuran.cloud) — nothing is hardcoded. Attribution is shown in the app footer. Qaida content is marked "needs review" until checked by a qualified qari.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Environment (optional Supabase)
Copy `.env.example` to `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
Without these, progress stays in the browser. Schema: `supabase/schema.sql`.

## Deploy
GitHub → Vercel (Next.js preset). Add the two Supabase env vars in Vercel, then set Supabase Auth Site URL + Redirect URL to the live domain.
