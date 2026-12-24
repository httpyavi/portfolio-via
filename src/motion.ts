import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * All scroll motion lives here. Parallax is only used inside illustrated scenes,
 * content is complete without it, and nothing runs for visitors who prefer reduced motion.
 */
export function startMotion(root: HTMLElement) {
  const mm = gsap.matchMedia(root);
  mm.add(
    { motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" },
    (context) => {
      const { motion, wide } = context.conditions!;
      if (!motion) return;
      const depth = wide ? 1 : 0.3; // much gentler on phones

      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed) * depth;
        const section = el.closest("section")!;
        const opening = section.id === "home";
        // the opening drifts away as you leave; later scenes rise into place as you arrive
        gsap.fromTo(el, { y: opening ? 0 : speed }, {
          y: opening ? speed : 0, ease: "none",
          scrollTrigger: {
            trigger: section,
            start: opening ? "top top" : "top bottom",
            end: opening ? "bottom top" : "bottom bottom",
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.from(el, {
          y: 22, opacity: 0, duration: 0.5, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });

      const across = (selector: string, trigger: string) => {
        const el = root.querySelector<HTMLElement>(selector);
        if (!el) return;
        gsap.fromTo(el, { x: () => -el.offsetWidth }, {
          x: () => el.parentElement!.clientWidth, ease: "none",
          scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: 0.4, invalidateOnRefresh: true },
        });
      };
      across(".stroll-via", ".band");
    },
  );

  // images, fonts and opened details change section heights
  let timer = 0;
  let height = document.body.offsetHeight;
  const observer = new ResizeObserver(() => {
    if (document.body.offsetHeight === height) return;
    height = document.body.offsetHeight;
    window.clearTimeout(timer);
    // "true" waits for scrolling to stop, so a refresh can't cut a menu jump short
    timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
  });
  observer.observe(document.body);
  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
    mm.revert();
  };
}
