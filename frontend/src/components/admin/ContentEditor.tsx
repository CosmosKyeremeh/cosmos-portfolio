"use client";

import { useEffect, useState } from "react";
import type { Resource } from "@/lib/server/content-schema";
import type { StoredContent } from "@/lib/server/content-store";
import { adminFetch, errorMessage } from "./api";
import { BasicFields } from "./BasicFields";
import { help, labels, newRecord } from "./editor-fields";

const format = (value: unknown) => JSON.stringify(value, null, 2);
function parseRecord(json: string): Record<string, unknown> | null {
  try { const value: unknown = JSON.parse(json); return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null; }
  catch { return null; }
}

export function ContentEditor({ resource, initialRecords }: { resource: Resource; initialRecords: StoredContent[] }) {
  const [records, setRecords] = useState(initialRecords);
  const [selected, setSelected] = useState<StoredContent | null>(initialRecords[0] ?? null);
  const [recordKey, setRecordKey] = useState(initialRecords[0]?.key ?? (resource === "profile" ? "profile" : ""));
  const [json, setJson] = useState(format(initialRecords[0]?.data ?? newRecord(resource)));
  const [baseline, setBaseline] = useState(json);
  const [publication, setPublication] = useState<"draft" | "published">(initialRecords[0]?.publication ?? "draft");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const parsed = parseRecord(json);
  const protectedProfile = resource === "profile" && selected?.publication === "published";
  const dirty = json !== baseline || publication !== (selected?.publication ?? "draft") || recordKey !== (selected?.key ?? (resource === "profile" ? "profile" : ""));
  const endpoint = `/api/admin/content/${resource}`;

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function open(record: StoredContent | null) {
    setSelected(record);
    setRecordKey(record?.key ?? (resource === "profile" ? "profile" : ""));
    const value = format(record?.data ?? newRecord(resource));
    setJson(value); setBaseline(value); setPublication(record?.publication ?? "draft"); setError(""); setMessage("");
  }
  function switchRecord(record: StoredContent | null) {
    if (dirty && !window.confirm("Discard your unsaved changes?")) return;
    open(record);
  }
  function changeKey(value: string) {
    setRecordKey(value);
    if (parsed && ["projects", "writing", "journey"].includes(resource)) setJson(format({ ...parsed, [resource === "journey" ? "id" : "slug"]: value }));
  }
  function changePublication(value: "draft" | "published") {
    setPublication(value);
    if (parsed && "publication" in parsed) setJson(format({ ...parsed, publication: value }));
  }
  async function save(event: React.FormEvent) {
    event.preventDefault(); setError(""); setMessage("");
    if (!parsed) { setError("The complete record must be a valid JSON object."); return; }
    setBusy(true);
    try {
      const { record } = await adminFetch<{ record: StoredContent }>(endpoint, "PUT", { key: recordKey, data: parsed, publication, revision: selected?.revision ?? null });
      setRecords((current) => [record, ...current.filter((item) => item.key !== record.key)]);
      open(record); setMessage(`Saved ${record.key} as ${record.publication}.`);
    } catch (failure) { setError(errorMessage(failure)); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!selected || !window.confirm(`Permanently delete ${selected.key}? This cannot be undone.`)) return;
    setBusy(true); setError(""); setMessage("");
    try {
      await adminFetch(endpoint, "DELETE", { key: selected.key, revision: selected.revision });
      const remaining = records.filter((item) => item.key !== selected.key);
      setRecords(remaining); open(remaining[0] ?? null); setMessage("Record deleted.");
    } catch (failure) { setError(errorMessage(failure)); }
    finally { setBusy(false); }
  }
  async function reload() {
    if (dirty && !window.confirm("Discard changes and reload the latest records?")) return;
    setBusy(true); setError(""); setMessage("");
    try {
      const result = await adminFetch<{ records: StoredContent[] }>(endpoint);
      setRecords(result.records); open(result.records.find((record) => record.key === selected?.key) ?? result.records[0] ?? null);
    } catch (failure) { setError(errorMessage(failure)); }
    finally { setBusy(false); }
  }

  return <div className="admin-stack">
    <div className="admin-page-heading"><p className="admin-eyebrow">Content library</p><h1>{labels[resource]}</h1><p>{help[resource]}</p></div>
    <div className="admin-editor-layout">
      <aside className="admin-panel admin-records"><div className="admin-actions"><button className="admin-button" onClick={() => switchRecord(null)} disabled={busy || (resource === "profile" && records.length > 0)}>New record</button><button className="admin-button admin-secondary" onClick={reload} disabled={busy}>Reload</button></div>
        <p className="admin-small">{records.length} record{records.length === 1 ? "" : "s"}. Most recently edited first.</p>
        <ul>{records.map((record) => <li key={record.key}><button type="button" disabled={busy} aria-pressed={selected?.key === record.key} onClick={() => switchRecord(record)}><strong>{record.key}</strong><span>{record.publication} · revision {record.revision}</span></button></li>)}</ul>
        {!records.length && <p>No records yet. Create one here or import the local content from Overview.</p>}
        {records.length === 500 && <p>The newest 500 records are shown.</p>}
      </aside>
      <form className="admin-panel admin-editor" onSubmit={save}>
        <h2>{selected ? "Edit record" : "Create record"}{dirty && <span className="admin-unsaved">Unsaved</span>}</h2>
        <fieldset disabled={busy}>
          <div className="admin-fields"><label className="admin-field"><span>Record key</span><input value={recordKey} required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={100} disabled={Boolean(selected) || resource === "profile"} onChange={(event) => changeKey(event.target.value)} /><small>Lowercase letters, numbers and hyphens. Keys are fixed after creation.</small></label>
          <label className="admin-field"><span>Publication</span><select value={publication} disabled={protectedProfile} onChange={(event) => changePublication(event.target.value as "draft" | "published")}><option value="draft">Draft</option><option value="published">Published</option></select><small>{protectedProfile ? "The public site needs this profile. It stays published and can be updated here." : "Saving as draft removes a currently published record from MongoDB-backed public pages."}</small></label></div>
          {parsed ? <BasicFields resource={resource} data={parsed} onChange={(value) => setJson(format(value))} /> : <p className="admin-error">Fix the JSON below to use the basic fields.</p>}
          <details className="admin-json" open={resource === "writing" || !parsed}><summary>Complete record editor (JSON)</summary><p>Edit structured sections, media and nested fields here. Changes synchronize with the basic fields. The server validates every save.</p><label className="admin-field"><span>Complete record JSON</span><textarea value={json} rows={20} spellCheck={false} onChange={(event) => setJson(event.target.value)} /></label></details>
          {error && <p className="admin-error" role="alert">{error}</p>}
          {message && <p className="admin-success" role="status">{message}</p>}
          <div className="admin-actions"><button className="admin-button" type="submit" disabled={!parsed}>{busy ? "Working…" : `Save ${publication}`}</button>{selected && <button className="admin-button admin-danger" type="button" disabled={protectedProfile} onClick={remove}>Delete record</button>}</div>
        </fieldset>
      </form>
    </div>
  </div>;
}
