"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";

export default function MagneticLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const element = useRef<HTMLAnchorElement>(null);
  const reset = () => { element.current?.style.removeProperty("translate"); };
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) { reset(); return; }
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.translate = `${(event.clientX - bounds.left - bounds.width / 2) * .07}px ${(event.clientY - bounds.top - bounds.height / 2) * .1}px`;
  };
  return <Link ref={element} href={href} className={className} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>{children}</Link>;
}
