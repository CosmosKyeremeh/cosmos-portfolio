import "server-only";
import { redirect } from "next/navigation";
import { requireOwner } from "./auth";
import { AdminError, adminIsConfigured } from "./config";

export async function ownerForPage() {
  if (!adminIsConfigured()) return null;
  try { return await requireOwner(); }
  catch (error) {
    if (error instanceof AdminError && error.status === 401) redirect("/admin/login");
    if (error instanceof AdminError && error.status === 403) redirect("/admin/login?error=access");
    throw error;
  }
}
