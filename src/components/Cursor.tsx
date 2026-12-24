import { useEffect, useRef } from "react";
import { useMediaQuery } from "../hooks";

/**
 * A pixel pointer (set in CSS), a ring that follows it and a small burst on click.
 * Only for a mouse or trackpad with motion allowed. Nothing here can receive a click.
 */
export function Cursor() {
  const on = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!on || !el) return;
    const root = document.documentElement;
    root.classList.add("game-cursor");

    const move = (e: PointerEvent) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const target = e.target as Element;
      // step aside for links and controls, where the system pointer matters
      el.dataset.over = target.closest("a, button, summary, input, textarea, select, dialog") ? "true" : "false";
      el.dataset.shown = "true";
    };
    const leave = () => (el.dataset.shown = "false");
    const burst = (e: PointerEvent) => {
      if (e.button !== 0) return;
      for (let i = 0; i < 8; i++) {
        const bit = document.createElement("i");
        bit.className = "spark";
        bit.setAttribute("aria-hidden", "true");
        bit.style.left = `${e.clientX}px`;
        bit.style.top = `${e.clientY}px`;
        document.body.append(bit);
        const angle = (i / 8) * Math.PI * 2, reach = i % 2 ? 18 : 26;
        bit.animate(
          [{ translate: "0 0", opacity: 1 }, { translate: `${Math.cos(angle) * reach}px ${Math.sin(angle) * reach}px`, opacity: 0 }],
          { duration: 420, easing: "steps(6, end)" },
        ).onfinish = () => bit.remove();
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", burst, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("game-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", burst);
      document.removeEventListener("pointerleave", leave);
    };
  }, [on]);

  return on ? <div ref={ring} className="cursor-ring" aria-hidden="true" data-shown="false" /> : null;
}
