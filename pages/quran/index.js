import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchAllChapters, fetchJuzList } from "../../lib/quranApi";

export default function QuranHome() {
  const [tab, setTab] = useState("surah"); // surah | juz
  const [chapters, setChapters] = useState(null);
  const [juzs, setJuzs] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setError(null);
    const task = tab === "surah" ? fetchAllChapters() : fetchJuzList();
    task
      .then((data) => {
        if (!active) return;
        if (tab === "surah") setChapters(data);
        else setJuzs(data);
      })
      .catch((err) => active && setError(err.message || "লোড করা যায়নি"));
    return () => {
      active = false;
    };
  }, [tab]);

  return (
    <div>
      <h1 className="text-xl font-semibold mb-1">সম্পূর্ণ কুরআন</h1>
      <p className="text-xs opacity-60 mb-4">
        সূরা অনুসারে অথবা পারা অনুসারে পড়তে পারবেন — তালিকা সরাসরি Quran.com API
        থেকে আনা হয়।
      </p>

      <div className="flex gap-2 mb-4 text-sm">
        <button
          onClick={() => setTab("surah")}
          className={`px-3 py-1.5 rounded-full border ${
            tab === "surah"
              ? "bg-teal text-parchment dark:bg-gold dark:text-ink border-transparent"
              : "border-teal/40 dark:border-gold-soft/40"
          }`}
        >
          সূরা অনুসারে
        </button>
        <button
          onClick={() => setTab("juz")}
          className={`px-3 py-1.5 rounded-full border ${
            tab === "juz"
              ? "bg-teal text-parchment dark:bg-gold dark:text-ink border-transparent"
              : "border-teal/40 dark:border-gold-soft/40"
          }`}
        >
          পারা অনুসারে
        </button>
      </div>

      {error && <p className="text-sm text-red-500">লোড করতে সমস্যা হয়েছে: {error}</p>}

      {tab === "surah" && (
        <div className="grid gap-2">
          {!chapters && !error && <p className="text-sm opacity-70">লোড হচ্ছে...</p>}
          {chapters?.map((c) => (
            <Link
              key={c.number}
              href={`/quran/${c.number}`}
              className="rounded-xl border border-teal/25 dark:border-gold-soft/25 p-3 flex items-center justify-between"
            >
              <span>
                <span className="text-xs opacity-50 mr-2">{c.number}.</span>
                <span className="font-semibold">{c.nameBn}</span>
              </span>
              <span className="text-xs opacity-60">{c.ayahCount} আয়াত</span>
            </Link>
          ))}
        </div>
      )}

      {tab === "juz" && (
        <div className="grid grid-cols-3 gap-2">
          {!juzs && !error && <p className="text-sm opacity-70 col-span-3">লোড হচ্ছে...</p>}
          {juzs?.map((j) => (
            <Link
              key={j.juzNumber}
              href={`/quran/juz/${j.juzNumber}`}
              className="rounded-xl border border-teal/25 dark:border-gold-soft/25 p-3 text-center font-semibold"
            >
              পারা {j.juzNumber}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
