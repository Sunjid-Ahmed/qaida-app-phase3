import { useCallback, useEffect, useRef, useState } from "react";

// Keeps the currently-playing ayah/line in view.
//
// Manual scrolling only pauses auto-scroll briefly (2.5s). After that —
// on the next ayah change, or via the periodic check while the same long
// ayah is still playing — the page scrolls back to the active card, even
// if the user scrolled far away. While the active card is off-screen a
// floating "চলমান লাইনে ফিরুন" button is shown for an instant return.
const MANUAL_PAUSE_MS = 2500;
const CHECK_MS = 700;
const AUTO_SCROLL_COOLDOWN_MS = 1200;
// Sticky header + mini player + toolbar height, roughly.
const TOP_OFFSET = 140;

function activeElement(activeId) {
  return activeId ? document.getElementById(activeId) : null;
}

// Returns "up" / "down" when the card is off-screen, null when visible.
function offscreenDirection(el) {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.bottom <= TOP_OFFSET) return "up";
  if (rect.top >= window.innerHeight - 40) return "down";
  return null;
}

export function useActiveLineScroll(activeId, isPlaying) {
  const [offscreen, setOffscreen] = useState(null); // "up" | "down" | null
  const manualUntilRef = useRef(0);
  const lastAutoScrollRef = useRef(0);
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  const scrollToActive = useCallback((force = false) => {
    const el = activeElement(activeIdRef.current);
    if (!el) return false;
    const now = Date.now();
    if (!force) {
      if (now < manualUntilRef.current) return false;
      if (now - lastAutoScrollRef.current < AUTO_SCROLL_COOLDOWN_MS) return false;
      if (!offscreenDirection(el)) return false;
    } else {
      manualUntilRef.current = 0;
    }
    lastAutoScrollRef.current = now;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    return true;
  }, []);

  const refreshOffscreen = useCallback(() => {
    setOffscreen(offscreenDirection(activeElement(activeIdRef.current)));
  }, []);

  // Manual scroll gestures pause auto-scroll briefly — never for good.
  useEffect(() => {
    function markManual() {
      manualUntilRef.current = Date.now() + MANUAL_PAUSE_MS;
    }
    function onKey(e) {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(e.key)) markManual();
    }
    window.addEventListener("wheel", markManual, { passive: true });
    window.addEventListener("touchmove", markManual, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", refreshOffscreen, { passive: true });
    window.addEventListener("resize", refreshOffscreen);
    return () => {
      window.removeEventListener("wheel", markManual);
      window.removeEventListener("touchmove", markManual);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", refreshOffscreen);
      window.removeEventListener("resize", refreshOffscreen);
    };
  }, [refreshOffscreen]);

  // Ayah/line change (or play pressed): centre the active card. If the
  // user just scrolled manually, wait out the short pause then return —
  // even if this same ayah is still playing.
  useEffect(() => {
    refreshOffscreen();
    if (!activeId || !isPlaying) return;
    const wait = manualUntilRef.current - Date.now();
    if (wait <= 0) {
      // Force on change so a partially-visible previous position still
      // recentres on the new line.
      const el = activeElement(activeId);
      if (el && offscreenDirection(el)) scrollToActive(true);
      else if (el) {
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        lastAutoScrollRef.current = Date.now();
        el.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
      }
      return;
    }
    const t = setTimeout(() => scrollToActive(), wait + 50);
    return () => clearTimeout(t);
  }, [activeId, isPlaying, refreshOffscreen, scrollToActive]);

  // Periodic check while playing: if the user scrolled far away during a
  // long ayah (no ayah change to trigger the effect above), bring the
  // active card back once the short manual pause expires.
  useEffect(() => {
    if (!activeId || !isPlaying) return;
    const id = setInterval(() => {
      refreshOffscreen();
      scrollToActive();
    }, CHECK_MS);
    return () => clearInterval(id);
  }, [activeId, isPlaying, refreshOffscreen, scrollToActive]);

  return { offscreen, scrollToActive };
}

export function ReturnToActiveButton({ offscreen, onClick }) {
  if (!offscreen) return null;
  return (
    <button type="button" className="return-to-active" onClick={() => onClick(true)}>
      <span aria-hidden="true">{offscreen === "up" ? "↑" : "↓"}</span>
      চলমান লাইনে ফিরুন
    </button>
  );
}
