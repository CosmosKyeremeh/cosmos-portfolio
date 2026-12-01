"use client";

import Link from "next/link";
export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <main id="main-content" className="container standalone-state"><p className="eyebrow">Something interrupted the page</p><h1>Let’s try that again.</h1><p>The page couldn’t load. You can retry or head back home.</p><div className="hero-actions"><button className="button button-primary" onClick={retry}>Try again</button><Link className="button button-secondary" href="/">Back to home</Link></div></main>;
}
