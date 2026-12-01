import type { Metadata } from "next";
import Link from "next/link";
import "./admin.css";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-shell">
    <header className="admin-header"><Link href="/admin" className="admin-brand">Cosmos <span>/ owner workspace</span></Link><Link href="/" className="admin-return">View portfolio ↗</Link></header>
    <main id="main-content" tabIndex={-1}>{children}</main>
  </div>;
}
