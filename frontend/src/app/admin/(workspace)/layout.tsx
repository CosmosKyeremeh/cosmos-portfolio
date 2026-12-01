import { AdminUnavailable } from "@/components/admin/AdminState";
import { AdminNav } from "@/components/admin/AdminNav";
import { AuthButton } from "@/components/admin/AuthButton";
import { ownerForPage } from "@/lib/server/admin-page";

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const owner = await ownerForPage();
  if (!owner) return <AdminUnavailable />;
  return <>
    <div className="admin-toolbar"><p>Signed in as {owner.user.name}</p><AuthButton signOut /></div>
    <AdminNav />
    {children}
  </>;
}
