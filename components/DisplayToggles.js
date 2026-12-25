import { useEffect, useState } from "react";

// Shared display preferences: Bangla pronunciation / meaning on-off.
// Persisted in localStorage, synced across reader + Qaida in same tab.
const KEYS = {
  pronunciation: "qaida-show-pronunciation",
  meaning: "qaida-show-meaning",
};
const EVENT = "qaida-display-prefs";

function read(key) {
  try {
    return window.localStorage.getItem(key) !== "0";
  } catch {
    return true;
  }
}

export function useDisplayPrefs() {
  const [showPronunciation, setShowPronunciationState] = useState(true);
  const [showMeaning, setShowMeaningState] = useState(true);

  useEffect(() => {
    const sync = () => {
      setShowPronunciationState(read(KEYS.pronunciation));
      setShowMeaningState(read(KEYS.meaning));
    };
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function set(key, value, setter) {
    setter(value);
    try {
      window.localStorage.setItem(key, value ? "1" : "0");
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }

  return {
    showPronunciation,
    showMeaning,
    setShowPronunciation: (v) => set(KEYS.pronunciation, v, setShowPronunciationState),
    setShowMeaning: (v) => set(KEYS.meaning, v, setShowMeaningState),
  };
}

function Toggle({ label, checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${
        checked
          ? "bg-teal text-parchment border-teal dark:bg-gold dark:text-ink dark:border-gold"
          : "border-teal/40 dark:border-gold-soft/40 opacity-70"
      }`}
    >
      {label}: {checked ? "সহ ✓" : "ছাড়া"}
    </button>
  );
}

// Sticky top toolbar — stays visible while scrolling the reader/Qaida.
export default function DisplayToggles({ prefs, children, showPronunciationToggle = true, showMeaningToggle = true }) {
  return (
    <div className="islamic-toolbar sticky top-2 z-20 -mx-1 px-3 py-2.5 mb-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {showPronunciationToggle && (
          <Toggle
            label="উচ্চারণ"
            checked={prefs.showPronunciation}
            onChange={prefs.setShowPronunciation}
          />
        )}
        {showMeaningToggle && (
          <Toggle label="অর্থ" checked={prefs.showMeaning} onChange={prefs.setShowMeaning} />
        )}
        {children}
      </div>
    </div>
  );
}
