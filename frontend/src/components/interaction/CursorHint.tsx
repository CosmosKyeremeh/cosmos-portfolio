"use client";

import { useEffect, useRef } from "react";

// A decorative contextual hint. The native pointer and hit targets stay intact.
export default function CursorHint() {
  const hint = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const hide = () => { hint.current?.removeAttribute("data-visible"); };
    const move = (event: PointerEvent) => {
      if (!preference.matches || event.pointerType !== "mouse") { hide(); return; }
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor]") : null;
      if (!target || !hint.current) { hide(); return; }
      hint.current.textContent = target.dataset.cursor || "Explore";
      hint.current.dataset.visible = "true";
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (hint.current) hint.current.style.transform = `translate3d(${Math.min(event.clientX + 18, window.innerWidth - 120)}px, ${Math.min(event.clientY + 18, window.innerHeight - 48)}px, 0)`;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    preference.addEventListener("change", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      preference.removeEventListener("change", hide);
    };
  }, []);
  return <div ref={hint} className="cursor-hint" aria-hidden="true" />;
}
