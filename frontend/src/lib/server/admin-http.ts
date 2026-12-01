import "server-only";
import { ZodError } from "zod";
import { requireOwner } from "./auth";
import { AdminError, assertMutationOrigin } from "./config";

export function adminJson(data: unknown, status = 200) {
  return Response.json(data, { status, headers: {
    "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow",
    "X-Content-Type-Options": "nosniff",
  } });
}

export function adminFailure(error: unknown) {
  if (error instanceof AdminError) return adminJson({ error: error.message }, error.status);
  if (error instanceof ZodError) return adminJson({ error: "Check the record fields.", issues: error.issues.map((issue) => `${issue.path.join(".") || "record"}: ${issue.message}`) }, 400);
  // Never return database details, environment values, or the submitted body.
  console.error("Admin request failed", error instanceof Error ? error.name : "UnknownError");
  return adminJson({ error: "The operation could not be completed. Check server configuration and try again." }, 503);
}

export async function adminRequest(request: Request, operation: () => Promise<unknown>) {
  try {
    if (request.method !== "GET") assertMutationOrigin(request);
    await requireOwner(request.headers);
    return adminJson(await operation());
  } catch (error) { return adminFailure(error); }
}

export async function readAdminJson(request: Request, maxBytes = 262144): Promise<unknown> {
  if (request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
    throw new AdminError("Send an application/json body.", 415);
  }
  if (Number(request.headers.get("content-length")) > maxBytes) throw new AdminError("The request body is too large.", 413);
  const reader = request.body?.getReader();
  if (!reader) throw new AdminError("A JSON body is required.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new AdminError("The request body is too large.", 413);
      }
      chunks.push(chunk.value);
    }
  } finally { reader.releaseLock(); }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { throw new AdminError("The request body is not valid JSON."); }
}
