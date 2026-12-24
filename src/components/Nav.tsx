import { useEffect, useState } from "react";
import { useTheme } from "../theme";
import { resumeUrl } from "../data/resume";

const links = [["about", "About"], ["work", "Work"], ["skills", "Skills"], ["achievements", "Awards"], ["journey", "Journey"], ["contact", "Contact"]];

const sun = "M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM5 5h6v6H5z";
const moon = "M6 1h5v2H9v2H8v5h1v1h2v1h3v-2h1v3h-2v2h-2v1H6v-1H4v-2H2v-2H1V6h1V4h2V2h2z";

/** `home` is the path back to the main page, for pages other than it. */
export function Nav({ onToggleTheme, home = "", page = "about" }: { onToggleTheme: () => void; home?: string; page?: string }) {
  const night = useTheme() === "night";
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40);
      const line = window.innerHeight * 0.4;
      let found = "";
      for (const [id] of links) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < line) found = id;
      }
      setCurrent(found);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`nav ${scrolled || open ? "solid" : ""}`}>
      <a className="nav-brand" href={`${home}#home`} onClick={() => setOpen(false)}>
        <span className="logo" style={{ maskImage: "url(./logo.png)" }} aria-hidden="true" />
        VIA
      </a>
      {resumeUrl && (
        <a className="nav-resume" href={resumeUrl} target="_blank" rel="noopener noreferrer">Résumé</a>
      )}
      <button type="button" className="theme-toggle" aria-pressed={night} aria-label="Night mode" title={night ? "Switch to day" : "Switch to night"} onClick={onToggleTheme}>
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true"><path d={night ? moon : sun} fill="currentColor" /></svg>
      </button>
      <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav-links" className={open ? "open" : ""} aria-label="Sections">
        {links.map(([id, label]) => (
          <a key={id} href={`${home}#${id}`} aria-current={home && id === page ? "page" : current === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
