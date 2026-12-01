import Link from "next/link";

export function AdminUnavailable() {
  return <section className="admin-panel admin-state">
    <p className="admin-eyebrow">Owner workspace</p>
    <h1>Administration is disabled</h1>
    <p>The owner workspace becomes available after its secure server configuration is complete.</p>
    <Link href="/" className="admin-button">Return to portfolio</Link>
  </section>;
}
