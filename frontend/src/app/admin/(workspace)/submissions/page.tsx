import { SubmissionInbox } from "@/components/admin/SubmissionInbox";
import { ownerForPage } from "@/lib/server/admin-page";
import { listSubmissions } from "@/lib/server/content-store";

export default async function SubmissionsPage() {
  if (!await ownerForPage()) return null;
  return <SubmissionInbox initialSubmissions={await listSubmissions()} />;
}
