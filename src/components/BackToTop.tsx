import { useEffect, useState } from "react";

/** Floating pixel button, shown once the page is scrolled past the first screen or so. */
export function BackToTop() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const toTop = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
  };
  return (
    <button type="button" className="btn to-top" data-shown={shown} aria-label="Back to the top" title="Back to the top" onClick={toTop}>
      <svg viewBox="0 0 7 5" width="21" height="15" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
        <path d="M3 0h1v1h1v1h1v1h1v2H6V4H5V3H4V2H3v1H2v1H1v1H0V3h1V2h1V1h1z" />
      </svg>
    </button>
  );
}
