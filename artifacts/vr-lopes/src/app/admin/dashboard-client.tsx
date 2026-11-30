"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { Project, ProjectStatus } from "@/data/project";
import type { AdminSessionUser } from "@/lib/security";
import { logout } from "./actions";
import { getAdminProjects } from "./project-actions";
import { type AdminMember, getAdminUsers } from "./user-actions";
import {
  type AdminContactMessage,
  getAdminContacts,
} from "./contact-admin-actions";
import {
  type SiteTrackingSummary,
  getSiteTrackingSummary,
} from "./metrics-actions";
import { AdminShell, type AdminSection } from "./components/admin-shell";
import { OverviewPanel } from "./components/overview-panel";
import { ProjectsPanel } from "./components/projects-panel";
import { ProjectEditorDialog } from "./components/project-editor-dialog";
import { ContactsPanel } from "./components/contacts-panel";
import { MetricsPanel } from "./components/metrics-panel";
import { AdminTeamPanel } from "./team-panel";
import { SettingsPanel } from "./components/settings-panel";
import type { SiteSettings } from "@/lib/site-settings";

interface AdminDashboardClientProps {
  initialItems: Project[];
  initialContacts: AdminContactMessage[];
  initialMembers: AdminMember[];
  initialTracking: SiteTrackingSummary | null;
  initialError?: string;
  initialSettings: SiteSettings;
  currentUser: AdminSessionUser;
}

export function AdminDashboardClient({
  initialItems,
  initialContacts,
  initialMembers,
  initialTracking,
  initialError,
  initialSettings,
  currentUser,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<AdminSection>("visao-geral");
  const [projects, setProjects] = useState<Project[]>(initialItems);
  const [contacts, setContacts] = useState<AdminContactMessage[]>(initialContacts);
  const [members, setMembers] = useState<AdminMember[]>(initialMembers);
  const [tracking, setTracking] = useState<SiteTrackingSummary | null>(
    initialTracking,
  );
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [globalError, setGlobalError] = useState<string | undefined>(initialError);
  const [refreshing, setRefreshing] = useState(false);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectInitialFilter, setProjectInitialFilter] = useState<{
    status?: ProjectStatus;
    category?: string;
  } | null>(null);
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);

  const handleSessionExpiry = useCallback(
    (error?: string) => {
      if (error === "Sessão expirada.") {
        router.push("/admin/login");
        router.refresh();
        return true;
      }
      return false;
    },
    [router],
  );

  const refreshAll = useCallback(async () => {
    setRefreshing(true);
    try {
      const [projRes, contactRes, memberRes, trackRes] = await Promise.all([
        getAdminProjects(),
        getAdminContacts(),
        getAdminUsers(),
        getSiteTrackingSummary(),
      ]);

      if (
        (!projRes.success && handleSessionExpiry(projRes.error)) ||
        (!contactRes.success && handleSessionExpiry(contactRes.error))
      ) {
        return;
      }

      if (projRes.success) setProjects(projRes.data);
      if (contactRes.success) setContacts(contactRes.data);
      if (memberRes.success) setMembers(memberRes.data);
      if (trackRes) setTracking(trackRes);

      const nextError = !projRes.success
        ? projRes.error
        : !contactRes.success
          ? contactRes.error
          : undefined;
      setGlobalError(nextError);
      if (nextError) toast.error(nextError);
    } finally {
      setRefreshing(false);
    }
  }, [handleSessionExpiry]);

  const refreshProjects = useCallback(async () => {
    setRefreshing(true);
    try {
      const projRes = await getAdminProjects();
      if (!projRes.success) {
        if (handleSessionExpiry(projRes.error)) return;
        toast.error(projRes.error);
        return;
      }
      setProjects(projRes.data);
    } finally {
      setRefreshing(false);
    }
  }, [handleSessionExpiry]);

  const refreshContacts = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await getAdminContacts();
      if (!res.success) {
        if (handleSessionExpiry(res.error)) return;
        toast.error(res.error);
        return;
      }
      setContacts(res.data);
    } finally {
      setRefreshing(false);
    }
  }, [handleSessionExpiry]);

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
    router.refresh();
  };

  const openNewProject = () => {
    setEditingProject(null);
    setEditorOpen(true);
  };

  const openEditProject = (project: Project) => {
    setEditingProject(project);
    setEditorOpen(true);
  };

  const unreadContactsCount = contacts.filter((c) => c.status === "novo").length;
  const activeMembersCount = members.filter((m) => m.active).length;

  return (
    <AdminShell
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      currentUser={currentUser}
      projectCount={projects.length}
      unreadContactsCount={unreadContactsCount}
      activeMembersCount={activeMembersCount}
      globalError={globalError}
      onRetryGlobal={() => void refreshAll()}
      onNewProject={openNewProject}
      onLogout={() => void handleLogout()}
    >
      {activeSection === "visao-geral" ? (
        <OverviewPanel
          projects={projects}
          contacts={contacts}
          refreshing={refreshing}
          onRefresh={() => void refreshAll()}
          onNewProject={openNewProject}
          onEditProject={openEditProject}
          onOpenProjectsFiltered={(filter) => {
            setProjectInitialFilter(filter);
            setActiveSection("obras");
          }}
          onOpenContacts={(contactId) => {
            if (contactId) setSelectedContactId(contactId);
            setActiveSection("contatos");
          }}
          onOpenMetrics={() => setActiveSection("metricas")}
        />
      ) : null}

      {activeSection === "obras" ? (
        <ProjectsPanel
          projects={projects}
          refreshing={refreshing}
          initialFilter={projectInitialFilter}
          onClearInitialFilter={() => setProjectInitialFilter(null)}
          onRefresh={refreshProjects}
          onProjectsChange={setProjects}
          onNewProject={openNewProject}
          onEditProject={openEditProject}
        />
      ) : null}

      {activeSection === "contatos" ? (
        <ContactsPanel
          contacts={contacts}
          initialSelectedId={selectedContactId}
          refreshing={refreshing}
          onRefresh={refreshContacts}
          onContactsChange={setContacts}
          onClearInitialSelected={() => setSelectedContactId(null)}
        />
      ) : null}

      {activeSection === "metricas" ? (
        <MetricsPanel
          projects={projects}
          contacts={contacts}
          tracking={tracking}
          refreshing={refreshing}
          onRefresh={refreshAll}
          onOpenProjectsFiltered={(filter) => {
            setProjectInitialFilter(filter);
            setActiveSection("obras");
          }}
          onOpenContacts={() => setActiveSection("contatos")}
        />
      ) : null}

      {activeSection === "redes" ? (
        <SettingsPanel settings={settings} onSettingsChange={setSettings} />
      ) : null}

      {activeSection === "equipe" ? (
        <AdminTeamPanel
          currentUser={currentUser}
          members={members}
          onMembersChange={setMembers}
        />
      ) : null}

      <ProjectEditorDialog
        open={editorOpen}
        editing={editingProject}
        onOpenChange={setEditorOpen}
        onSaved={refreshProjects}
      />
    </AdminShell>
  );
}
