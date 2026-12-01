"use client";

import type { Resource } from "@/lib/server/content-schema";
import { fields, type Field } from "./editor-fields";

export function BasicFields({ resource, data, onChange }: { resource: Resource; data: Record<string, unknown>; onChange: (data: Record<string, unknown>) => void }) {
  function update(field: Field, value: string | boolean) {
    const next = { ...data };
    if (field.optional && value === "") delete next[field.key];
    else next[field.key] = field.type === "lines" ? String(value).split("\n").filter((line) => line.trim()) : field.type === "number" ? Number(value) : value;
    onChange(next);
  }
  return <div className="admin-fields">
    {fields[resource].map((field) => {
      const value = data[field.key];
      const display = Array.isArray(value) ? value.join("\n") : typeof value === "string" || typeof value === "number" ? value : "";
      return <label key={field.key} className={field.type === "checkbox" ? "admin-checkbox" : "admin-field"}>
        {field.type === "checkbox" ? <><input type="checkbox" checked={value === true} onChange={(event) => update(field, event.target.checked)} />{field.label}</> : <>
          <span>{field.label}{field.optional ? " (optional)" : ""}</span>
          {field.options ? <select value={String(display)} onChange={(event) => update(field, event.target.value)}>{field.options.map((option) => <option key={option}>{option}</option>)}</select>
            : field.type === "textarea" || field.type === "lines" ? <textarea rows={3} value={display} onChange={(event) => update(field, event.target.value)} />
            : <input type={field.type || "text"} value={display} min={field.type === "number" ? 0 : undefined} onChange={(event) => update(field, event.target.value)} />}
        </>}
      </label>;
    })}
  </div>;
}
