import { ImportContent } from "@/components/admin/ImportContent";
import { ownerForPage } from "@/lib/server/admin-page";

export default async function AdminPage() {
  if (!await ownerForPage()) return null;
  const databaseIsPublic = process.env.CONTENT_SOURCE === "mongodb";
  return <div className="admin-stack">
    <div className="admin-page-heading"><p className="admin-eyebrow">Content administration</p><h1>A place to keep your work current.</h1><p>Edit projects, writing and profile details. Save drafts before publishing.</p></div>
    <section className="admin-panel"><h2>Public content: {databaseIsPublic ? "MongoDB" : "local repository"}</h2><p>{databaseIsPublic ? "Published records in this workspace are used by the public site. Saving a published record makes your changes public; saving it as a draft removes it from public listings." : "The public site currently reads local repository content. Changes here stay in MongoDB until the server owner explicitly switches CONTENT_SOURCE to mongodb."}</p></section>
    <ImportContent />
    <section className="admin-panel"><h2>Media and messages</h2><p>The media library records existing asset URLs and metadata. File uploads are not connected. The inbox can manage stored submissions; the current contact form does not populate it.</p></section>
  </div>;
}
