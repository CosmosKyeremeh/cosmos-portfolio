"use client";

import { useState } from "react";
import { adminFetch, errorMessage } from "./api";

export function ImportContent() {
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  async function importRecords() {
    setBusy(true); setMessage(""); setError("");
    try {
      const result = await adminFetch<{ inserted: number; skipped: number }>("/api/admin/import", "POST", { confirm: "import-local-content" });
      setMessage(`Import finished: ${result.inserted} created, ${result.skipped} existing records skipped.`);
      setConfirmed(false);
    } catch (failure) { setError(errorMessage(failure)); }
    finally { setBusy(false); }
  }
  return <section className="admin-panel">
    <h2>Start with the portfolio content</h2>
    <p>Copy the current repository projects, writing, journey, profile and referenced media into MongoDB. Their existing publication states are preserved. Existing keys are skipped.</p>
    <label className="admin-checkbox"><input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} disabled={busy} /> I want to import the current local content.</label>
    <button className="admin-button" type="button" disabled={!confirmed || busy} onClick={importRecords}>{busy ? "Importing…" : "Import local content"}</button>
    {message && <p className="admin-success" role="status">{message}</p>}
    {error && <p className="admin-error" role="alert">{error}</p>}
  </section>;
}
