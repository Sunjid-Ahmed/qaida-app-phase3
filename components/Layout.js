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
      <footer className="developer-footer">
        <div className="islamic-divider" aria-hidden="true"><span>✦ ✦ ✦</span></div>
        <section className="developer-card" aria-label="Developer">
          <p className="developer-label">Developer</p>
          <p className="developer-name">Sunjid Ahmed Siyem</p>
          <p className="developer-role">Quran App — কায়দা থেকে কুরআন শিক্ষা</p>
          <div className="developer-links">
            <a
              className="developer-link"
              href="https://github.com/Sunjid-Ahmed"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.27.41.36.78 1.06 0 .76-.01 1.38-.01 1.56 0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub · Sunjid-Ahmed
            </a>
            <a
              className="developer-link developer-link-ghost"
              href="https://github.com/Sunjid-Ahmed/quran-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Repository
            </a>
            <a
              className="developer-link developer-link-ghost"
              href="https://quran-app-bn.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live App
            </a>
          </div>
          <p className="developer-copy">© 2026 Sunjid Ahmed Siyem · MIT License</p>
        </section>
      </footer>
    </div>
  );
}
