import { z } from "zod";
import { adminRequest, readAdminJson } from "@/lib/server/admin-http";
import { keySchema, resourceSchema, saveSchema } from "@/lib/server/content-schema";
import { deleteContent, listContent, saveContent } from "@/lib/server/content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Context = { params: Promise<{ resource: string }> };

export async function GET(request: Request, context: Context) {
  return adminRequest(request, async () => {
    const resource = resourceSchema.parse((await context.params).resource);
    return { records: await listContent(resource, request.headers) };
  });
}

export async function PUT(request: Request, context: Context) {
  return adminRequest(request, async () => {
    const resource = resourceSchema.parse((await context.params).resource);
    const input = saveSchema.parse(await readAdminJson(request));
    return { record: await saveContent({ ...input, resource }, request.headers) };
  });
}

export async function DELETE(request: Request, context: Context) {
  return adminRequest(request, async () => {
    const resource = resourceSchema.parse((await context.params).resource);
    const { key, revision } = z.object({ key: keySchema, revision: z.number().int().min(1) }).strict().parse(await readAdminJson(request));
    await deleteContent(resource, key, revision, request.headers);
    return { deleted: key };
  });
}
