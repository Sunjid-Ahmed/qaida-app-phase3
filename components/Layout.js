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
          <Link href="/" className="brand-link flex items-center gap-2.5 text-lg font-bold">
            <svg width="30" height="30" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
              <path d="M24 3 L29 19 L45 24 L29 29 L24 45 L19 29 L3 24 L19 19 Z" fill="none" stroke="#ffffff" strokeWidth="2.2"/>
              <rect x="15" y="15" width="18" height="18" transform="rotate(45 24 24)" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth="1.4"/>
              <circle cx="24" cy="24" r="4.5" fill="#ffffff"/>
            </svg>
            Quran App
          </Link>
          <div className="flex items-center gap-2">
            {configured && (
              <Link href="/account" className="account-link text-xs underline underline-offset-4">
                {user ? "অ্যাকাউন্ট" : "সাইন ইন"}
              </Link>
            )}
            <button
              onClick={toggleDark}
              aria-label="ডার্ক মোড পরিবর্তন করুন"
              className="theme-toggle-btn text-sm px-3.5 py-1.5"
            >
              {dark ? "☀️ লাইট" : "🌙 ডার্ক"}
            </button>
          </div>
        </div>
        <MiniPlayer />
      </header>
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-8">{children}</main>
      <footer className="islamic-footer" aria-hidden="true">✦ ✦ ✦</footer>
    </div>
  );
}
