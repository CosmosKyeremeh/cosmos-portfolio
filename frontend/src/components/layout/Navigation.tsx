"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Menu, X, FileText } from "lucide-react";
import { navigation } from "@/lib/site";

export default function Navigation() {
  const pathname = usePathname();
  const mobile = useRef<HTMLDetailsElement>(null);
  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  const close = () => { if (mobile.current) mobile.current.open = false; };
  return <header className="site-header">
    <div className="container nav-row">
      <Link className="wordmark" href="/" aria-label="Cosmos Kyeremeh, home" onClick={close}>cosmos<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(link =>
        <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined}>{link.label}</Link>
      )}</nav>
      <Link className="nav-resume" href="/resume"><FileText size={15} /><span>Résumé</span></Link>
      <details className="mobile-menu" ref={mobile} onKeyDown={event => { if (event.key === "Escape") { close(); mobile.current?.querySelector("summary")?.focus(); } }}>
        <summary aria-label="Toggle navigation"><Menu className="menu-open-icon" size={22} /><X className="menu-close-icon" size={22} /></summary>
        <nav aria-label="Mobile navigation">{navigation.map(link =>
          <Link key={link.href} href={link.href} onClick={close} aria-current={active(link.href) ? "page" : undefined}>{link.label}<span aria-hidden="true">{link.label === "Lab" ? "A little curiosity" : ""}</span></Link>
        )}<Link href="/resume" onClick={close}>View résumé</Link></nav>
      </details>
    </div>
  </header>;
}
