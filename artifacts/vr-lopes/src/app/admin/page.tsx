import { redirect } from "next/navigation";
import { getCurrentAdmin } from "./actions";
import { getAdminProjects } from "./project-actions";
import { getAdminUsers } from "./user-actions";
import { getAdminContacts } from "./contact-admin-actions";
import { getSiteTrackingSummary } from "./metrics-actions";
import { AdminDashboardClient } from "./dashboard-client";
import { readSiteSettings } from "@/lib/site-settings-server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const currentUser = await getCurrentAdmin();

  if (!currentUser) {
    redirect("/admin/login");
  }

  const [projectsResult, membersResult, contactsResult, tracking, settings] =
    await Promise.all([
      getAdminProjects(),
      getAdminUsers(),
      getAdminContacts(),
      getSiteTrackingSummary(),
      readSiteSettings(),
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
      initialSettings={settings}
      initialError={initialError}
      currentUser={currentUser}
    />
  );
}
