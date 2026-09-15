import { redirect } from "next/navigation";
import { checkSession } from "./actions";
import { getAdminProjects } from "./project-actions";
import { AdminDashboardClient } from "./dashboard-client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const isAuthenticated = await checkSession();
  
  if (!isAuthenticated) {
    redirect("/admin/login");
  }

  const result = await getAdminProjects();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <AdminDashboardClient
        initialItems={result.data}
        initialError={result.success ? undefined : result.error}
      />
    </main>
  );
}
