import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, saveProgress, setDarkMode } from "../lib/syncProgress";
import { useAuth } from "./AuthContext";
import MiniPlayer from "./MiniPlayer";

export default function Layout({ children }) {
  const [dark, setDark] = useState(false);
  const { user, configured } = useAuth();

  useEffect(() => {
    let active = true;
    loadProgress(user?.id).then((p) => {
      if (active) setDark(!!p.darkMode);
    });
    return () => {
      active = false;
    };
  }, [user?.id]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  async function toggleDark() {
    const next = !dark;
    setDark(next);
    const p = await loadProgress(user?.id);
    await saveProgress(setDarkMode(p, next), user?.id);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="islamic-header">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-teal dark:text-gold-soft">
            <svg width="26" height="26" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
              <path d="M24 3 L29 19 L45 24 L29 29 L24 45 L19 29 L3 24 L19 19 Z" fill="none" stroke="#C9922B" strokeWidth="2.4"/>
              <circle cx="24" cy="24" r="5" fill="#0B4F4A"/>
            </svg>
            কুরআন শিক্ষা
          </Link>
          <div className="flex items-center gap-2">
            {configured && (
              <Link href="/account" className="text-xs underline opacity-80">
                {user ? "অ্যাকাউন্ট" : "সাইন ইন"}
              </Link>
            )}
            <button
              onClick={toggleDark}
              aria-label="ডার্ক মোড পরিবর্তন করুন"
              className="text-sm px-3 py-1 rounded-full border border-teal/40 dark:border-gold-soft/50"
            >
              {dark ? "☀️ লাইট" : "🌙 ডার্ক"}
            </button>
          </div>
        </div>
        <MiniPlayer />
      </header>
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6">{children}</main>
      <footer className="islamic-footer" aria-hidden="true">✦ ✦ ✦</footer>
    </div>
  );
}
