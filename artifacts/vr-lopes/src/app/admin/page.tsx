import { redirect } from "next/navigation";
import { getCurrentAdmin } from "./actions";
import { getAdminProjects } from "./project-actions";
import { getAdminUsers } from "./user-actions";
import { getAdminContacts } from "./contact-admin-actions";
import { getSiteTrackingSummary } from "./metrics-actions";
import { AdminDashboardClient } from "./dashboard-client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const currentUser = await getCurrentAdmin();

  if (!currentUser) {
    redirect("/admin/login");
  }

  const [projectsResult, membersResult, contactsResult, tracking] =
    await Promise.all([
      getAdminProjects(),
      getAdminUsers(),
      getAdminContacts(),
      getSiteTrackingSummary(),
    ]);

  const initialError = !projectsResult.success
    ? projectsResult.error
    : !contactsResult.success
      ? contactsResult.error
      : undefined;

  return (
    <AdminDashboardClient
      initialItems={projectsResult.data}
      initialContacts={contactsResult.data}
      initialMembers={membersResult.data}
      initialTracking={tracking}
      initialError={initialError}
      currentUser={currentUser}
    />
  );
}
