import { z } from "zod";
import { adminRequest, readAdminJson } from "@/lib/server/admin-http";
import { importLocalContent } from "@/lib/server/import-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  return adminRequest(request, async () => {
    z.object({ confirm: z.literal("import-local-content") }).strict().parse(await readAdminJson(request));
    return importLocalContent(request.headers);
  });
}
