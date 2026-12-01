"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["/admin", "Overview"], ["/admin/projects", "Projects"], ["/admin/writing", "Writing"], ["/admin/journey", "Journey"], ["/admin/profile", "Profile"], ["/admin/media", "Media"], ["/admin/submissions", "Inbox"]];

export function AdminNav() {
  const pathname = usePathname();
  return <nav className="admin-nav" aria-label="Administration">
    {links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
  </nav>;
}
