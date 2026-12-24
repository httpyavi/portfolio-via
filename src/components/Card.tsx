import { useId, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks";

/** A two-sided project card. With reduced motion both sides are simply shown, one under the other. */
export function Card({ name, title, kind, art, short, back, className = "" }: {
  name: string;
  title?: React.ReactNode;
  kind: string;
  art: React.ReactNode;
  short: string;
  back: React.ReactNode;
  className?: string;
}) {
  const flat = usePrefersReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const id = useId();
  const flipButton = useRef<HTMLButtonElement>(null);
  const turned = flipped && !flat;
  return (
    <article className={`card ${className} ${turned ? "flipped" : ""} ${flat ? "flat" : ""}`} aria-label={name}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !flipped) return;
        setFlipped(false);
        flipButton.current?.focus(); // the back is about to become unreachable
      }}>
      <div className="card-inner">
        <div className="card-face card-front" inert={turned}>
          <div className="card-art">{art}</div>
          <h3 translate="no">{title ?? name}</h3>
          <p className="kind">{kind}</p>
          <p>{short}</p>
        </div>
        <div className="card-face card-back" id={id} inert={!flat && !flipped}>
          <h4 translate="no">{name}</h4>
          {back}
        </div>
      </div>
      {!flat && (
        <button ref={flipButton} type="button" className="btn card-flip" aria-expanded={flipped} aria-controls={id} onClick={() => setFlipped(!flipped)}>
          {flipped ? "Back to the front" : "View project details"}<span className="sr-only">: {name}</span>
        </button>
      )}
    </article>
  );
}

export function CardLinks({ name, links }: { name: string; links: [string, string][] }) {
  return (
    <p className="card-links">
      {links.map(([label, href]) => (
        <a key={href} className="btn ghost small-btn" href={href} target="_blank" rel="noopener noreferrer">
          {label}<span className="sr-only">: {name}</span>
        </a>
      ))}
    </p>
  );
}
