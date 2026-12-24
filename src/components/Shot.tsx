/** A screenshot that opens large when clicked. */
export function Shot({ src, alt, w, h, className = "" }: { src: string; alt: string; w: number; h: number; className?: string }) {
  return (
    <button type="button" className={`shot ${className}`} data-zoom>
      <img src={`./img/${src}.webp`} alt={alt} width={w} height={h} loading="lazy" />
    </button>
  );
}
