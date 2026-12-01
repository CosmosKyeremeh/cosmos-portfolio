"use client";

export default function AdminError({ retry }: { retry: () => void }) {
  return <section className="admin-panel admin-state"><h1>Workspace unavailable</h1><p>The operation could not be completed. Check the server configuration or retry.</p><button className="admin-button" onClick={retry}>Try again</button></section>;
}
