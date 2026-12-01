"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import styles from "./Gallery.module.css";

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const captionId = useId();
  const current = images[Math.min(active, images.length - 1)];

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    if (!element) return;
    if (!element.open) element.showModal();
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  function open(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setActive(index);
    setIsOpen(true);
  }

  function close() { dialog.current?.close(); }

  function afterClose() {
    setIsOpen(false);
    touch.current = null;
    opener.current?.focus({ preventScroll: true });
  }

  function step(direction: number) {
    setActive((index) => (index + direction + images.length) % images.length);
  }

  function keyboard(event: KeyboardEvent<HTMLDialogElement>) {
    if (images.length < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function swipe(event: TouchEvent<HTMLDivElement>) {
    const start = touch.current;
    const end = event.changedTouches[0];
    touch.current = null;
    if (!start || !end || images.length < 2) return;
    const distance = end.clientX - start.x;
    if (Math.abs(distance) > 55 && Math.abs(distance) > Math.abs(end.clientY - start.y) * 1.5) {
      step(distance > 0 ? -1 : 1);
    }
  }

  if (!current) return null;

  return (
    <div className={styles.gallery}>
      <div className={styles.grid}>
        {images.map((item, index) => (
          <figure className={styles.figure} key={`${item.src}-${index}`}>
            <a href={item.src} className={styles.thumbnail} onClick={(event) => open(event, index)} aria-label={`Expand image: ${item.alt}`}>
              <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 700px) 100vw, 50vw" className={styles.preview} />
              <span className={styles.expand}><Expand size={16} aria-hidden="true" /> Expand image</span>
            </a>
            {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} aria-describedby={captionId} onClose={afterClose} onKeyDown={keyboard} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className={styles.viewer}>
          <header className={styles.toolbar}>
            <h2 id={titleId}>Project gallery</h2>
            <button ref={closeButton} type="button" onClick={close} className={styles.iconButton} aria-label="Close gallery"><X size={22} aria-hidden="true" /></button>
          </header>
          <div className={styles.stage} onTouchStart={(event) => { const point = event.touches[0]; touch.current = event.touches.length === 1 && point ? { x: point.clientX, y: point.clientY } : null; }} onTouchEnd={swipe} onTouchCancel={() => { touch.current = null; }}>
            {isOpen && <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="95vw" className={styles.fullImage} />}
          </div>
          <footer className={styles.viewerFooter}>
            <div aria-live="polite" aria-atomic="true">
              <p className={styles.counter}>Image {active + 1} of {images.length}</p>
              <p id={captionId} className={styles.viewerCaption}>{current.caption || current.alt}</p>
            </div>
            {images.length > 1 && <div className={styles.controls}>
              <button type="button" className={styles.iconButton} aria-label="Previous image" onClick={() => step(-1)}><ChevronLeft size={22} aria-hidden="true" /></button>
              <button type="button" className={styles.iconButton} aria-label="Next image" onClick={() => step(1)}><ChevronRight size={22} aria-hidden="true" /></button>
            </div>}
          </footer>
        </div>
      </dialog>
    </div>
  );
}
