"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./PointerSurface.module.css";

type PointerSurfaceProps = {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
};

const interactivePointer = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function PointerSurface({ children, className = "", tilt = false }: PointerSurfaceProps) {
  const surface = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  function reset() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    surface.current?.removeAttribute("data-active");
    surface.current?.style.setProperty("--rotate-x", "0deg");
    surface.current?.style.setProperty("--rotate-y", "0deg");
  }

  useEffect(() => {
    const preference = window.matchMedia(interactivePointer);
    const clear = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      surface.current?.removeAttribute("data-active");
      surface.current?.style.setProperty("--rotate-x", "0deg");
      surface.current?.style.setProperty("--rotate-y", "0deg");
    };
    preference.addEventListener("change", clear);
    return () => {
      preference.removeEventListener("change", clear);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia(interactivePointer).matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const element = surface.current;
      if (!element) return;
      element.dataset.active = "true";
      element.style.setProperty("--pointer-x", `${x * 100}%`);
      element.style.setProperty("--pointer-y", `${y * 100}%`);
      element.style.setProperty("--rotate-x", `${tilt ? (0.5 - y) * 5 : 0}deg`);
      element.style.setProperty("--rotate-y", `${tilt ? (x - 0.5) * 5 : 0}deg`);
      frame.current = null;
    });
  }

  return (
    <div
      ref={surface}
      className={`${styles.surface} ${className}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
      <span className={styles.light} aria-hidden="true" />
    </div>
  );
}
