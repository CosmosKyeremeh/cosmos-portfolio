import "server-only";

export class AdminError extends Error {
  constructor(message: string, public readonly status = 400) {
    super(message);
    this.name = "AdminError";
  }
}

const required = ["BETTER_AUTH_URL", "BETTER_AUTH_SECRET", "GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET", "ADMIN_GITHUB_ID", "MONGODB_URI"] as const;

export function adminIsConfigured(): boolean {
  try { getAdminConfig(); return true; } catch { return false; }
}

export function getAdminConfig() {
  if (process.env.ADMIN_ENABLED !== "true" || !required.every((name) => Boolean(process.env[name]?.trim()))) {
    throw new AdminError("Administration is not configured.", 503);
  }
  let url: URL;
  try { url = new URL(process.env.BETTER_AUTH_URL!); }
  catch { throw new AdminError("The authentication origin is not valid.", 503); }
  if (url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new AdminError("The authentication origin is not valid.", 503);
  }
  if (url.protocol !== "https:" && !(process.env.NODE_ENV !== "production" && url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) {
    throw new AdminError("Administration requires a secure origin.", 503);
  }
  const secret = process.env.BETTER_AUTH_SECRET!;
  const ownerId = process.env.ADMIN_GITHUB_ID!;
  if (secret.length < 32 || !/^[1-9]\d*$/.test(ownerId)) {
    throw new AdminError("The authentication configuration is incomplete.", 503);
  }
  getDatabaseConfig();
  return {
    origin: url.origin,
    secret,
    ownerId,
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
  };
}

export function getDatabaseConfig() {
  const uri = process.env.MONGODB_URI;
  const database = process.env.MONGODB_DB || "cosmos_portfolio";
  if (!uri || !/^mongodb(?:\+srv)?:\/\//.test(uri) || !/^[a-zA-Z0-9_-]{1,64}$/.test(database)) {
    throw new AdminError("Content storage is not configured.", 503);
  }
  return { uri, database };
}

export function assertMutationOrigin(request: Request) {
  if (request.headers.get("origin") !== getAdminConfig().origin) {
    throw new AdminError("This request origin is not allowed.", 403);
  }
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    throw new AdminError("Cross-site requests are not allowed.", 403);
  }
}
