"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch, errorMessage } from "./api";

export function AuthButton({ signOut = false }: { signOut?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function authenticate() {
    setBusy(true); setError("");
    try {
      if (signOut) {
        await adminFetch("/api/auth/sign-out", "POST", {});
        router.replace("/admin/login");
        router.refresh();
      } else {
        const result = await adminFetch<{ url?: string }>("/api/auth/sign-in/social", "POST", { provider: "github" });
        if (!result.url || new URL(result.url).origin !== "https://github.com") throw new Error("GitHub sign-in did not return a valid destination.");
        window.location.assign(result.url);
      }
    } catch (failure) { setError(errorMessage(failure)); setBusy(false); }
  }
  return <div>
    <button className="admin-button" type="button" onClick={authenticate} disabled={busy}>{busy ? "Please wait…" : signOut ? "Sign out" : "Continue with GitHub"}</button>
    {error && <p className="admin-error" role="alert">{error}</p>}
  </div>;
}
