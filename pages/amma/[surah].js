import { useRouter } from "next/router";
import { getSurahMeta } from "../../data/juzAmmaSurahs";
import SurahReader from "../../components/SurahReader";

export default function AmmaSurahPage() {
  const router = useRouter();
  const { surah } = router.query;
  const meta = surah ? getSurahMeta(surah) : null;

  if (!surah || !meta) return null;

  return (
    <SurahReader
      chapterNumber={Number(surah)}
      nameBn={meta.nameBn}
      backHref="/amma"
      backLabel="সূরা তালিকা"
    />
  );
}
