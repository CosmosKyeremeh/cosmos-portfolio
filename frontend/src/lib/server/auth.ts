import "server-only";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { headers } from "next/headers";
import { AdminError, getAdminConfig } from "./config";
import { getDatabase, getMongoClient } from "./database";

function createAuth() {
  const config = getAdminConfig();
  return betterAuth({
    appName: "Cosmos Portfolio",
    baseURL: config.origin,
    secret: config.secret,
    trustedOrigins: [config.origin],
    database: mongodbAdapter(getDatabase(), { client: getMongoClient() }),
    emailAndPassword: { enabled: false },
    socialProviders: {
      github: {
        clientId: config.clientId,
        clientSecret: config.clientSecret,
        scope: ["read:user", "user:email"],
        mapProfileToUser(profile) {
          const githubId = String(profile.id);
          if (githubId !== config.ownerId) {
            throw new APIError("FORBIDDEN", { message: "This GitHub account is not allowed." });
          }
          return { githubId };
        },
      },
    },
    user: {
      additionalFields: { githubId: { type: "string", required: false, input: false } },
      deleteUser: { enabled: false },
    },
    account: { accountLinking: { enabled: false }, encryptOAuthTokens: true },
    session: { expiresIn: 60 * 60 * 8, updateAge: 60 * 30, cookieCache: { enabled: false } },
    rateLimit: { enabled: true, storage: "database", window: 60, max: 30 },
    advanced: {
      useSecureCookies: config.origin.startsWith("https:"),
      defaultCookieAttributes: { httpOnly: true, sameSite: "lax", path: "/" },
    },
    databaseHooks: {
      account: { create: { before: async (account) => {
        if (account.providerId !== "github" || account.accountId !== config.ownerId) return false;
        return { data: account };
      } } },
    },
  });
}

let authInstance: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  getAdminConfig();
  return authInstance ??= createAuth();
}

export async function requireOwner(requestHeaders?: Headers) {
  const config = getAdminConfig();
  const session = await getAuth().api.getSession({
    headers: requestHeaders ?? await headers(),
    query: { disableCookieCache: true, disableRefresh: true },
  });
  if (!session) throw new AdminError("Sign in to continue.", 401);
  // githubId is mapped from GitHub's numeric ID by the server and is not writable
  // through client signup/update fields. Re-check it for every protected operation.
  if (session.user.githubId !== config.ownerId) throw new AdminError("Owner access is required.", 403);
  return session;
}
