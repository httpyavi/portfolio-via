import { useCallback, useEffect, useSyncExternalStore } from "react";

export function useMediaQuery(query: string) {
  const subscribe = useCallback((change: () => void) => {
    const m = window.matchMedia(query);
    m.addEventListener("change", change);
    return () => m.removeEventListener("change", change);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** The page is drawn after it loads, so a link like index.html#work has to be followed once it exists. */
export function useHashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    jump();
    // again once fonts have settled the line heights
    void document.fonts.ready.then(() => requestAnimationFrame(jump));
  }, []);
}
