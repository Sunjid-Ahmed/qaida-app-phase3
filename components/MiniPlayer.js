import Link from "next/link";
import { useAudio, toBnDigits } from "./AudioProvider";

// Top mini player: rendered inside the sticky header (Layout), so it is
// visible on every page — dashboard included — while a surah is playing
// or paused. Tapping the title returns to the exact ayah in the reader.

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${toBnDigits(m)}:${toBnDigits(String(s).padStart(2, "0"))}`;
}

export default function MiniPlayer() {
  const {
    now, isPlaying, ended, currentTime, duration,
    togglePlayPause, next, prev, stop,
  } = useAudio();

  if (!now) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const status = isPlaying ? "চলছে" : ended ? "শেষ হয়েছে" : "বিরতি";
  const returnHref = now.returnHref
    ? `${now.returnHref}#ayah-${now.verseKey}`
    : `/quran/${now.chapterNumber}#ayah-${now.verseKey}`;

  return (
    <div className="mini-player" role="region" aria-label="এখন চলছে">
      <div className="max-w-2xl mx-auto px-4 py-2 flex items-center gap-2 sm:gap-3">
        <span className={`eq-bars ${isPlaying ? "is-playing" : ""}`} aria-hidden="true">
          <span /><span /><span /><span />
        </span>

        <Link href={returnHref} className="flex-1 min-w-0 leading-tight">
          <span className="block truncate text-sm font-semibold text-teal dark:text-gold-soft">
            {now.titleBn || `সূরা ${toBnDigits(now.chapterNumber)}`}
            <span className="font-normal opacity-80"> · আয়াত {toBnDigits(now.verseNumber)}</span>
          </span>
          <span className="block text-[11px] opacity-70">
            {status} · {toBnDigits(now.index + 1)}/{toBnDigits(now.total)} · {fmtTime(currentTime)} / {fmtTime(duration)}
          </span>
        </Link>

        <div className="flex items-center gap-1 shrink-0">
          <button onClick={prev} disabled={now.index <= 0} aria-label="আগের আয়াত"
            className="mini-btn disabled:opacity-30">⏮</button>
          <button onClick={togglePlayPause}
            aria-label={isPlaying ? "বিরতি দিন" : "আবার চালান"}
            className="mini-btn mini-btn-main">
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={next} disabled={now.index >= now.total - 1} aria-label="পরের আয়াত"
            className="mini-btn disabled:opacity-30">⏭</button>
          <button onClick={stop} aria-label="বন্ধ করুন" className="mini-btn">✕</button>
        </div>
      </div>
      <div className="mini-progress" aria-hidden="true">
        <div style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
