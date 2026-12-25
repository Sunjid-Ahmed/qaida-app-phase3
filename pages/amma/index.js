import Link from "next/link";
import { juzAmmaSurahs } from "../../data/juzAmmaSurahs";

export default function AmmaList() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-1">আম্মা পারা — সূরাসমূহ</h1>
      <p className="text-xs opacity-60 mb-4">
        আল-ফাতিহা দিয়ে শুরু, তারপর ৩০তম পারার সূরাগুলো ক্রমানুসারে।
      </p>
      <div className="grid gap-2 stagger">
        {juzAmmaSurahs.map((s) => (
          <Link
            key={s.number}
            href={`/amma/${s.number}`}
            className="islamic-card card-hover rounded-2xl border border-teal/25 dark:border-gold-soft/25 p-3 flex items-center justify-between"
          >
            <span className="font-semibold">{s.nameBn}</span>
            <span className="text-xs opacity-60">{s.ayahCount} আয়াত</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
