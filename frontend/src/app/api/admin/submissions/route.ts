import { z } from "zod";
import { adminRequest, readAdminJson } from "@/lib/server/admin-http";
import { deleteSubmission, listSubmissions, updateSubmission } from "@/lib/server/content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const idSchema = z.string().uuid();

export async function GET(request: Request) {
  return adminRequest(request, async () => ({ submissions: await listSubmissions(request.headers) }));
}

export async function PATCH(request: Request) {
  return adminRequest(request, async () => {
    const { id, status } = z.object({ id: idSchema, status: z.enum(["unread", "read", "replied"]) }).strict().parse(await readAdminJson(request));
    await updateSubmission(id, status, request.headers);
    return { id, status };
  });
}

export async function DELETE(request: Request) {
  return adminRequest(request, async () => {
    const { id } = z.object({ id: idSchema }).strict().parse(await readAdminJson(request));
    await deleteSubmission(id, request.headers);
    return { deleted: id };
  });
}
