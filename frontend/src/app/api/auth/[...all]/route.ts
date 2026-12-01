import { getAuth, requireOwner } from "@/lib/server/auth";
import { AdminError, assertMutationOrigin, getAdminConfig } from "@/lib/server/config";
import { adminFailure, adminJson, readAdminJson } from "@/lib/server/admin-http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handler(request: Request, context: { params: Promise<{ all: string[] }> }) {
  try {
    getAdminConfig();
    const path = (await context.params).all.join("/");
    const allowed = request.method === "GET"
      ? ["callback/github", "get-session"].includes(path)
      : ["sign-in/social", "sign-out"].includes(path);
    if (!allowed) return adminJson({ error: "Not found." }, 404);
    if (path === "get-session") {
      const session = await requireOwner(request.headers);
      return adminJson(session);
    }
    let authRequest = request;
    if (request.method === "POST") {
      assertMutationOrigin(request);
      const body = await readAdminJson(request, 4096);
      const authHeaders = new Headers(request.headers);
      authHeaders.delete("content-length");
      if (path === "sign-in/social") {
        if (!body || typeof body !== "object" || !("provider" in body) || body.provider !== "github") {
          throw new AdminError("Use the owner GitHub account.");
        }
        // Fix redirects and provider options server-side; no arbitrary signup/linking.
        authRequest = new Request(request.url, { method: "POST", headers: authHeaders, body: JSON.stringify({
          provider: "github", callbackURL: "/admin", errorCallbackURL: "/admin/login?error=signin",
        }) });
      } else {
        authRequest = new Request(request.url, { method: "POST", headers: authHeaders, body: "{}" });
      }
    }
    const response = await getAuth().handler(authRequest);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  } catch (error) { return adminFailure(error); }
}

export const GET = handler;
export const POST = handler;
