import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress } from "../lib/syncProgress";
import { useAuth } from "../components/AuthContext";
import { qaidaLessons } from "../data/qaidaData";

export default function Home() {
  const [progress, setProgress] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    let active = true;
    loadProgress(user?.id).then((p) => {
      if (active) setProgress(p);
    });
    return () => {
      active = false;
    };
  }, [user?.id]);

  if (!progress) return null;

  const completed = progress.completedLessonIds.length;
  const total = qaidaLessons.length;

  return (
    <div>
      <div className="islamic-hero mb-6">
        <div className="hero-ornament text-lg" aria-hidden="true">✦ ✦ ✦</div>
        <h1 className="hero-title mb-2">Quran App</h1>
        <p className="hero-subtitle">আসসালামু আলাইকুম — ধাপে ধাপে কুরআন পড়া শিখুন, আজ থেকেই শুরু করি।</p>
      </div>

      <div className="islamic-card rounded-2xl border border-teal/20 dark:border-gold-soft/20 p-4 mb-6 flex items-center justify-between">
        <div>
          <div className="text-sm opacity-70">ধারাবাহিক দিন (স্ট্রিক)</div>
          <div className="text-xl font-semibold">🔥 {progress.streak.count} দিন</div>
        </div>
        <div className="text-right">
          <div className="text-sm opacity-70">সম্পন্ন কায়দা পাঠ</div>
          <div className="text-xl font-semibold">
            {completed} / {total}
          </div>
        </div>
      </div>

      <div className="grid gap-3 stagger">
        <Link
          href="/qaida"
          className="module-card module-card-primary"
        >
          কায়দা →
          <span className="module-card-sub">হরফ ও হরকত শিখুন</span>
        </Link>
        <Link
          href="/amma"
          className="module-card"
        >
          আম্মা পারা →
          <span className="module-card-sub">ছোট সূরা পড়ুন ও শুনুন</span>
        </Link>
        <Link
          href="/quran"
          className="module-card"
        >
          সম্পূর্ণ কুরআন →
          <span className="module-card-sub">সূরা, বিষয় বা পারা অনুসারে</span>
        </Link>
      </div>

      <p className="text-xs opacity-60 mt-6">
        কায়দা, আম্মা পারা ও সম্পূর্ণ কুরআন — তিনটি মডিউলই এখন পরীক্ষার জন্য
        প্রস্তুত। আরবি টেক্সট, বাংলা অনুবাদ ও ক্বারীর অডিও সরাসরি Quran.com ও
        AlQuran.cloud থেকে আনা হয়।
      </p>
    </div>
  );
}
