import { AdminUnavailable } from "@/components/admin/AdminState";
import { AuthButton } from "@/components/admin/AuthButton";
import { adminIsConfigured } from "@/lib/server/config";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!adminIsConfigured()) return <AdminUnavailable />;
  const { error } = await searchParams;
  return <section className="admin-panel admin-state">
    <p className="admin-eyebrow">Private access</p>
    <h1>Your portfolio workspace</h1>
    <p>Sign in with the owner GitHub account to manage content and publication.</p>
    {error && <p className="admin-error" role="alert">Sign-in could not be completed. Use the configured owner account and try again.</p>}
    <AuthButton />
  </section>;
}
