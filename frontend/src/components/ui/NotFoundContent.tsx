import Link from "next/link";

export default function NotFoundContent() {
  return <section className="container standalone-state"><p className="eyebrow">404 · A small detour</p><h1>This page took<br /><em>another path.</em></h1><p>The page may have moved, or this story hasn’t been published yet.</p><div className="hero-actions"><Link className="button button-primary" href="/">Back to home</Link><Link className="button button-secondary" href="/work">Explore the work</Link></div></section>;
}
