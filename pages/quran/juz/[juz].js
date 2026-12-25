import { useRouter } from "next/router";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchJuzList, fetchChapterMeta } from "../../../lib/quranApi";
import SurahReader from "../../../components/SurahReader";

export default function JuzPage() {
  const router = useRouter();
  const { juz } = router.query;
  const [sections, setSections] = useState(null);
  const [names, setNames] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!juz) return;
    let active = true;
    setSections(null);
    setError(null);
    fetchJuzList()
      .then(async (list) => {
        const entry = list.find((j) => j.juzNumber === Number(juz));
        if (!entry) throw new Error("এই পারার তথ্য পাওয়া যায়নি");
        if (!active) return;
        setSections(entry.sections);
        const metas = await Promise.all(
          entry.sections.map((s) => fetchChapterMeta(s.chapterNumber).catch(() => null))
        );
        if (!active) return;
        const map = {};
        entry.sections.forEach((s, i) => {
          map[s.chapterNumber] = metas[i]?.nameBn || `সূরা ${s.chapterNumber}`;
        });
        setNames(map);
      })
      .catch((err) => active && setError(err.message || "লোড করা যায়নি"));
    return () => {
      active = false;
    };
  }, [juz]);

  if (!juz) return null;

  return (
    <div>
      <Link href="/quran" className="text-xs opacity-60 underline">
        ← সূরা/পারা তালিকা
      </Link>
      <h1 className="text-xl font-semibold mt-1 mb-1">পারা {juz}</h1>
      <p className="text-xs opacity-60 mb-4">
        বাংলা অনুবাদ: মুহিউদ্দীন খান · একাধিক সূরা থাকলে একের পর এক দেখানো হচ্ছে।
      </p>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {!sections && !error && <div className="skeleton-list" aria-label="লোড হচ্ছে"><div className="skeleton-card"/><div className="skeleton-card"/><div className="skeleton-card"/></div>}

      {sections?.map((s) => (
        <div key={s.chapterNumber} className="mb-8">
          <h2 className="text-sm font-semibold opacity-80 mb-2">
            {names[s.chapterNumber] || `সূরা ${s.chapterNumber}`} ({s.startAyah}–{s.endAyah})
          </h2>
          <SurahReader
            chapterNumber={s.chapterNumber}
            ayahRange={{ start: s.startAyah, end: s.endAyah }}
            hideIntro
            hideTitle
          />
        </div>
      ))}
    </div>
  );
}
