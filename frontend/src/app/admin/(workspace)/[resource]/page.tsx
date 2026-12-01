import { notFound } from "next/navigation";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { ownerForPage } from "@/lib/server/admin-page";
import { resourceSchema } from "@/lib/server/content-schema";
import { listContent } from "@/lib/server/content-store";

export default async function ResourcePage({ params }: { params: Promise<{ resource: string }> }) {
  if (!await ownerForPage()) return null;
  const resource = resourceSchema.safeParse((await params).resource);
  if (!resource.success) notFound();
  return <ContentEditor key={resource.data} resource={resource.data} initialRecords={await listContent(resource.data)} />;
}
