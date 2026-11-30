import { redirect } from "next/navigation";
import { getCurrentAdmin } from "./actions";
import { getAdminProjects } from "./project-actions";
import { getAdminUsers } from "./user-actions";
import { AdminDashboardClient } from "./dashboard-client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const currentUser = await getCurrentAdmin();

  if (!currentUser) {
    redirect("/admin/login");
  }

  const [projectsResult, membersResult] = await Promise.all([
    getAdminProjects(),
    getAdminUsers(),
  ]);

  const supabaseMigrationAvailable = Boolean(
    currentUser.role === "owner" &&
      process.env.SUPABASE_URL?.trim() &&
      (process.env.SUPABASE_SECRET_KEY?.trim() ||
        process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()),
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <AdminDashboardClient
        initialItems={projectsResult.data}
        initialError={projectsResult.success ? undefined : projectsResult.error}
        currentUser={currentUser}
        initialMembers={membersResult.data}
        supabaseMigrationAvailable={supabaseMigrationAvailable}
      />
    </div>
  );
}
