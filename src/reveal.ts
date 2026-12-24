/**
 * Headings and content slide up and fade in the first time they reach the viewport.
 * Nothing is hidden in the markup or the stylesheet by default: only this script hides
 * things, and only ones still below the screen, so a failure leaves the page readable.
 */
const BLOCKS = [
  ".title-row", ".title", ".subtitle", ".hint", ".profile", ".deck > .card", ".see-other",
  ".skill-group", ".also", ".cabinet-row", ".certs > li", ".timeline > li",
  ".dialogue", ".socials", ".story-grid > *",
].join(",");

export function startReveals(root: HTMLElement) {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const waiting = new Set<HTMLElement>(
    [...root.querySelectorAll<HTMLElement>(BLOCKS)].filter(
      // a block inside another block arrives with it
      (el) => !el.parentElement?.closest(BLOCKS) && el.getBoundingClientRect().top > window.innerHeight * 0.92,
    ),
  );
  const timers: number[] = [];
  let heard = false;

  const show = (el: HTMLElement, delay = 0) => {
    if (!waiting.delete(el)) return;
    observer.unobserve(el);
    el.style.transitionDelay = `${delay}ms`;
    el.classList.add("reveal-in");
    el.classList.remove("reveal-wait");
    // hand the element's own transitions back once it has arrived
    timers.push(window.setTimeout(() => {
      el.classList.remove("reveal-in");
      el.style.transitionDelay = "";
    }, delay + 800));
  };
  const showAll = () => [...waiting].forEach((el) => show(el));

  const observer = new IntersectionObserver((entries) => {
    heard = true;
    let order = 0; // things that arrive together follow one another
    entries.forEach((e) => e.isIntersecting && show(e.target as HTMLElement, Math.min(order++, 5) * 110));
  }, { rootMargin: "0px 0px -8% 0px" });

  // an observer always reports once; if it never does, don't leave anything hidden
  // (counted from the second frame: a slow device may still be painting the scenery before that)
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => timers.push(window.setTimeout(() => heard || showAll(), 1500)));
  });
  waiting.forEach((el) => {
    el.classList.add("reveal-wait");
    observer.observe(el);
  });

  const onFocus = (e: FocusEvent) => {
    const el = (e.target as Element).closest<HTMLElement>(".reveal-wait");
    if (el) show(el);
  };
  root.addEventListener("focusin", onFocus);
  window.addEventListener("beforeprint", showAll);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    timers.forEach(window.clearTimeout);
    waiting.forEach((el) => el.classList.remove("reveal-wait"));
    root.removeEventListener("focusin", onFocus);
    window.removeEventListener("beforeprint", showAll);
  };
}
