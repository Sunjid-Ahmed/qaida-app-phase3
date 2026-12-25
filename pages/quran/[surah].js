import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { fetchChapterMeta } from "../../lib/quranApi";
import SurahReader from "../../components/SurahReader";

export default function QuranSurahPage() {
  const router = useRouter();
  const { surah } = router.query;
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    if (!surah) return;
    let active = true;
    setMeta(null);
    fetchChapterMeta(surah)
      .then((m) => active && setMeta(m))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [surah]);

  if (!surah) return null;

  return (
    <SurahReader
      chapterNumber={Number(surah)}
      nameBn={meta?.nameBn}
      backHref="/quran"
      backLabel="সূরা/পারা তালিকা"
    />
  );
}
