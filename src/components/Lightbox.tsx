import { useEffect, useRef, useState } from "react";

export function Lightbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const open = (event: MouseEvent) => {
      const img = (event.target as Element).closest("[data-zoom]")?.querySelector("img");
      if (!img) return;
      setImage({ src: img.src, alt: img.alt });
      dialog.current?.showModal();
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  return (
    <dialog ref={dialog} aria-label="Enlarged screenshot" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <form method="dialog"><button className="btn">Close</button></form>
      {image && <img src={image.src} alt={image.alt} />}
    </dialog>
  );
}
