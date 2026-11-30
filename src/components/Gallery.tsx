"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { wedding } from "@/config/wedding";
import { dictionary } from "@/i18n/dictionary";

function GalleryItem({
  src,
  alt,
  index,
  onOpen,
}: {
  src: string;
  alt: string;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);
  const { reduced } = useSite();

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.22 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const tilt = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--rx", `${(-py * 14).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--ry", `${(px * 16).toFixed(2)}deg`);
    event.currentTarget.classList.add("is-hot");
  };

  const rest = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.classList.remove("is-hot");
    event.currentTarget.classList.add("is-set");
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`gallery-item ${shown ? "is-in" : ""}`}
      style={{ transitionDelay: `${Math.min(index, 6) * 90}ms`, ["--i" as string]: index }}
      onClick={onOpen}
      onPointerMove={tilt}
      onPointerLeave={rest}
    >
      <span className="gallery-card">
        <img src={src} alt={alt} />
        <span className="gallery-shine" />
      </span>
    </button>
  );
}

export function Gallery() {
  const { locale, setAuto } = useSite();
  const copy = dictionary[locale];
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photos = wedding.photos;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
  }, [index]);

  const close = () => setIndex(null);
  const step = (direction: number) => {
    if (index === null || photos.length === 0) return;
    setIndex((index + direction + photos.length) % photos.length);
  };

  return (
    <section className="section">
      <Reveal>
        <h2 className="section-title display">{copy.galleryTitle}</h2>
        {photos.length > 0 ? <p className="gallery-note">{copy.galleryNote}</p> : null}
        {photos.length === 0 ? (
          <div className="gallery-empty">
            <img src="/media/vine.png" alt="" />
            <p>{copy.galleryEmpty}</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {photos.map((photo, photoIndex) => (
              <GalleryItem
                key={photo.src}
                src={photo.src}
                alt={photo.alt[locale]}
                index={photoIndex}
                onOpen={() => {
                  setAuto(false);
                  setIndex(photoIndex);
                }}
              />
            ))}
          </div>
        )}
      </Reveal>
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={copy.galleryTitle}
        onClose={close}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {index !== null && photos[index] ? (
          <div className="lightbox-body">
            <img key={photos[index].src} src={photos[index].src} alt={photos[index].alt[locale]} />
            <div className="lightbox-nav">
              <button type="button" onClick={() => step(-1)}>
                {copy.galleryPrev}
              </button>
              <button type="button" onClick={close}>
                {copy.galleryClose}
              </button>
              <button type="button" onClick={() => step(1)}>
                {copy.galleryNext}
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
