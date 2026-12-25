import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, saveProgress, setDarkMode } from "../lib/syncProgress";
import { useAuth } from "./AuthContext";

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
      <header className="border-b-2 border-gold/60 dark:border-gold/40 bg-parchment/80 dark:bg-parchmentDark/80 backdrop-blur">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold text-teal dark:text-gold-soft">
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
      </header>
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
