"use client";

import { useState } from "react";
import type { StoredSubmission } from "@/lib/server/content-store";
import { adminFetch, errorMessage } from "./api";

export function SubmissionInbox({ initialSubmissions }: { initialSubmissions: StoredSubmission[] }) {
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const visible = submissions.filter((item) => filter === "all" || item.status === filter);

  async function update(id: string, status: StoredSubmission["status"]) {
    setBusy(true); setError(""); setMessage("");
    try {
      await adminFetch("/api/admin/submissions", "PATCH", { id, status });
      setSubmissions((items) => items.map((item) => item._id === id ? { ...item, status } : item));
      setMessage(`Message marked ${status}.`);
    } catch (failure) { setError(errorMessage(failure)); }
    finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (!window.confirm("Permanently delete this message? This cannot be undone.")) return;
    setBusy(true); setError(""); setMessage("");
    try {
      await adminFetch("/api/admin/submissions", "DELETE", { id });
      setSubmissions((items) => items.filter((item) => item._id !== id)); setMessage("Message deleted.");
    } catch (failure) { setError(errorMessage(failure)); }
    finally { setBusy(false); }
  }
  async function reload() {
    setBusy(true); setError(""); setMessage("");
    try {
      const result = await adminFetch<{ submissions: StoredSubmission[] }>("/api/admin/submissions");
      setSubmissions(result.submissions); setMessage("Inbox refreshed.");
    } catch (failure) { setError(errorMessage(failure)); }
    finally { setBusy(false); }
  }

  return <div className="admin-stack">
    <div className="admin-page-heading"><p className="admin-eyebrow">Private correspondence</p><h1>Inbox</h1><p>Read stored submissions and track replies. The current contact form is not connected to this inbox.</p></div>
    <section className="admin-panel">
      <div className="admin-toolbar"><label className="admin-field"><span>Show messages</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All messages</option><option value="unread">Unread</option><option value="read">Read</option><option value="replied">Replied</option></select></label><button className="admin-button admin-secondary" disabled={busy} onClick={reload}>Reload inbox</button></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {message && <p className="admin-success" role="status">{message}</p>}
      {!visible.length && <p className="admin-empty">No {filter === "all" ? "stored" : filter} messages. New contact submissions will appear here only after server-side inbox delivery is connected.</p>}
      <div className="admin-stack">{visible.map((item) => <details className="admin-message" key={item._id}>
        <summary><strong>{item.subject}</strong><span>{item.name} · {item.status}</span></summary>
        <div className="admin-message-body"><p><a href={`mailto:${encodeURIComponent(item.email)}`}>{item.email}</a> · <time dateTime={item.createdAt}>{item.createdAt.replace("T", " ").slice(0, 19)} UTC</time></p><p className="admin-message-text">{item.message}</p>
          <div className="admin-actions"><label className="admin-field"><span>Message status</span><select disabled={busy} value={item.status} onChange={(event) => update(item._id, event.target.value as StoredSubmission["status"])}><option value="unread">Unread</option><option value="read">Read</option><option value="replied">Replied</option></select></label><a className="admin-button admin-secondary" href={`mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}>Open email reply</a><button className="admin-button admin-danger" disabled={busy} onClick={() => remove(item._id)}>Delete message</button></div>
          <p className="admin-small">Reply opens your email application. Marking a message replied does not send email.</p>
        </div>
      </details>)}</div>
      {submissions.length === 200 && <p className="admin-small">The newest 200 messages are shown.</p>}
    </section>
  </div>;
}
