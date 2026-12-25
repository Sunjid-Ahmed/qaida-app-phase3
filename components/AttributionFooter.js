import { ATTRIBUTION } from "../lib/quranApi";

export default function AttributionFooter() {
  return (
    <div className="mt-6 pt-4 border-t border-teal/15 dark:border-gold-soft/15 text-[11px] opacity-60 leading-relaxed">
      <p>{ATTRIBUTION.text}</p>
      <p>{ATTRIBUTION.translation}</p>
      <p>{ATTRIBUTION.audio}</p>
      <p>
        সূত্র:{" "}
        <a className="underline" href="https://tanzil.net" target="_blank" rel="noreferrer">
          tanzil.net
        </a>{" "}
        ·{" "}
        <a className="underline" href="https://quran.com" target="_blank" rel="noreferrer">
          quran.com
        </a>{" "}
        ·{" "}
        <a className="underline" href="https://alquran.cloud" target="_blank" rel="noreferrer">
          alquran.cloud
        </a>
      </p>
    </div>
  );
}
