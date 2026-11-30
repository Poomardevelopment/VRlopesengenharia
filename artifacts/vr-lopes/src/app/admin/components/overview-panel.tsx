"use client";

import { useMemo } from "react";
import { ArrowRight, Plus, RefreshCw } from "lucide-react";
import { PROJECT_STATUSES, type Project, type ProjectStatus } from "@/data/project";
import type { AdminContactMessage } from "../contact-admin-actions";
import {
  ADMIN_BUTTON_PRIMARY,
  ADMIN_BUTTON_SECONDARY,
  AdminEmptyState,
  AdminSectionHeader,
  ContactStatusBadge,
  MetricCell,
  formatAreaM2,
  formatDatePtBr,
  formatNumberPtBr,
} from "./admin-primitives";

interface OverviewPanelProps {
  projects: Project[];
  contacts: AdminContactMessage[];
  refreshing: boolean;
  onRefresh: () => void;
  onNewProject: () => void;
  onEditProject: (project: Project) => void;
  onOpenProjectsFiltered: (filter: { status?: ProjectStatus; category?: string }) => void;
  onOpenContacts: (contactId?: number) => void;
  onOpenMetrics: () => void;
}

interface AuditIssue {
  id: string;
  project: Project;
  reason: string;
}

export function OverviewPanel({
  projects,
  contacts,
  refreshing,
  onRefresh,
  onNewProject,
  onEditProject,
  onOpenProjectsFiltered,
  onOpenContacts,
  onOpenMetrics,
}: OverviewPanelProps) {
  const stats = useMemo(() => {
    const totalBuiltArea = projects.reduce(
      (sum, item) => sum + (Number.isFinite(item.area) ? item.area : 0),
      0,
    );
    const avgArea = projects.length > 0 ? totalBuiltArea / projects.length : 0;

    const statusCounts = PROJECT_STATUSES.map((status) => {
      const count = projects.filter((item) => item.status === status).length;
      const pct = projects.length > 0 ? Math.round((count / projects.length) * 100) : 0;
      return { status, count, pct };
    });

    const categoryMap = new Map<string, number>();
    for (const project of projects) {
      for (const cat of project.category) {
        const clean = cat.trim();
        if (!clean) continue;
        categoryMap.set(clean, (categoryMap.get(clean) ?? 0) + 1);
      }
    }

    const topCategories = Array.from(categoryMap.entries())
      .map(([name, count]) => ({
        name,
        count,
        pct: projects.length > 0 ? Math.round((count / projects.length) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const issues: AuditIssue[] = [];
    for (const project of projects) {
      if (project.images.length < 3) {
        issues.push({
          id: `${project.id}-photos`,
          project,
          reason:
            project.images.length === 0
              ? "Sem fotos cadastradas"
              : `${project.images.length} foto(s) na galeria`,
        });
      } else if (!project.area || project.area <= 0) {
        issues.push({
          id: `${project.id}-area`,
          project,
          reason: "Área construída zerada",
        });
      } else if (project.description.trim().length < 60) {
        issues.push({
          id: `${project.id}-desc`,
          project,
          reason: "Descrição muito curta",
        });
      } else if (!project.youtubeUrl && !project.tour360Url) {
        issues.push({
          id: `${project.id}-media`,
          project,
          reason: "Sem vídeo ou Tour 360",
        });
      }
    }

    const unreadContacts = contacts.filter((c) => c.status === "novo").length;
    const completedCount = projects.filter((p) => p.status === "Concluído").length;
    const inProgressCount = projects.filter((p) => p.status === "Em Obras").length;
    const readyCount = projects.filter(
      (p) => p.status === "Pronto para Construir",
    ).length;

    return {
      totalBuiltArea,
      avgArea,
      statusCounts,
      topCategories,
      issues,
      unreadContacts,
      completedCount,
      inProgressCount,
      readyCount,
    };
  }, [projects, contacts]);

  const maxCategoryCount = Math.max(1, ...stats.topCategories.map((c) => c.count));
  const recentContacts = contacts.slice(0, 5);

  const statusBarTone: Record<ProjectStatus, string> = {
    Concluído: "bg-emerald-700",
    "Em Obras": "bg-amber-600",
    "Pronto para Construir": "bg-secondary",
  };

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Visão geral"
        action={
          <>
            <button
              type="button"
              onClick={onRefresh}
              disabled={refreshing}
              className={ADMIN_BUTTON_SECONDARY}
              aria-label="Atualizar dados do painel"
            >
              <RefreshCw
                size={15}
                aria-hidden="true"
                className={refreshing ? "animate-spin" : ""}
              />
              <span className="hidden sm:inline">Atualizar</span>
            </button>
            <button
              type="button"
              onClick={onNewProject}
              className={ADMIN_BUTTON_PRIMARY}
            >
              <Plus size={16} aria-hidden="true" />
              <span>Nova obra</span>
            </button>
          </>
        }
      />

      <section
        aria-label="Resumo do portfólio"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-4"
      >
        <MetricCell
          label="Obras publicadas"
          value={formatNumberPtBr(projects.length)}
          detail={`${stats.completedCount} concluídas`}
        />
        <MetricCell
          label="Área construída"
          value={formatAreaM2(stats.totalBuiltArea)}
          detail={projects.length > 0 ? `Média de ${formatAreaM2(stats.avgArea)}` : undefined}
        />
        <MetricCell
          label="Em obras agora"
          value={formatNumberPtBr(stats.inProgressCount)}
          detail={`${stats.readyCount} prontas para construir`}
          emphasis={stats.inProgressCount > 0 ? "warning" : "default"}
        />
        <MetricCell
          label="Contatos novos"
          value={formatNumberPtBr(stats.unreadContacts)}
          detail={`${formatNumberPtBr(contacts.length)} no total`}
          emphasis={stats.unreadContacts > 0 ? "accent" : "default"}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-border">
            <h2 className="font-display text-base font-semibold text-foreground">
              Obras por status
            </h2>
            <button
              type="button"
              onClick={() => onOpenProjectsFiltered({})}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 ease-out cursor-pointer"
            >
              <span>Ver catálogo</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>

          {projects.length === 0 ? (
            <div className="pt-4">
              <AdminEmptyState
                title="Nenhuma obra cadastrada"
                description="Cadastre a primeira obra para acompanhar a distribuição do catálogo."
                action={
                  <button
                    type="button"
                    onClick={onNewProject}
                    className={ADMIN_BUTTON_PRIMARY}
                  >
                    <Plus size={15} aria-hidden="true" />
                    <span>Cadastrar primeira obra</span>
                  </button>
                }
              />
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {stats.statusCounts.map((row) => (
                <button
                  key={row.status}
                  type="button"
                  onClick={() => onOpenProjectsFiltered({ status: row.status })}
                  className="block w-full text-left group cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-150 ease-out">
                      {row.status}
                    </span>
                    <span className="tabular-nums text-xs text-muted-foreground">
                      <strong className="font-semibold text-foreground">{row.count}</strong>{" "}
                      ({row.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full rounded-sm bg-muted overflow-hidden">
                    <div
                      className={`h-full ${statusBarTone[row.status]}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-sm border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-border">
            <h2 className="font-display text-base font-semibold text-foreground">
              Obras por categoria
            </h2>
            <button
              type="button"
              onClick={onOpenMetrics}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 ease-out cursor-pointer"
            >
              <span>Ver métricas</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>

          {stats.topCategories.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Nenhuma categoria registrada nas obras.
            </p>
          ) : (
            <div className="mt-4 space-y-3.5">
              {stats.topCategories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => onOpenProjectsFiltered({ category: cat.name })}
                  className="block w-full text-left group cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate font-medium text-foreground group-hover:text-primary transition-colors duration-150 ease-out">
                      {cat.name}
                    </span>
                    <span className="shrink-0 tabular-nums text-xs font-semibold text-foreground">
                      {cat.count}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-sm bg-muted overflow-hidden">
                    <div
                      className="h-full bg-secondary"
                      style={{ width: `${Math.round((cat.count / maxCategoryCount) * 100)}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-border bg-card">
          <div className="flex items-center justify-between gap-2 border-b border-border px-5 py-4">
            <h2 className="font-display text-base font-semibold text-foreground">
              Cadastros para revisar
            </h2>
            <span className="text-xs font-medium tabular-nums text-muted-foreground">
              {stats.issues.length}
            </span>
          </div>

          {stats.issues.length === 0 ? (
            <div className="px-5 py-8 text-sm text-muted-foreground">
              {projects.length === 0
                ? "Os alertas de preenchimento aparecem assim que houver obras no catálogo."
                : "Todas as obras possuem galeria mínima, área construída, descrição e mídia."}
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {stats.issues.slice(0, 6).map((issue) => (
                <li
                  key={issue.id}
                  className="flex items-center justify-between gap-4 px-5 py-3 hover:bg-muted/40 transition-colors duration-150 ease-out"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {issue.project.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{issue.reason}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEditProject(issue.project)}
                    className="shrink-0 rounded-sm border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted transition-colors duration-150 ease-out cursor-pointer"
                  >
                    Completar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-sm border border-border bg-card">
          <div className="flex items-center justify-between gap-2 border-b border-border px-5 py-4">
            <h2 className="font-display text-base font-semibold text-foreground">
              Últimos contatos
            </h2>
            <button
              type="button"
              onClick={() => onOpenContacts()}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 ease-out cursor-pointer"
            >
              <span>Abrir caixa</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>

          {recentContacts.length === 0 ? (
            <div className="px-5 py-8 text-sm text-muted-foreground">
              Nenhuma mensagem recebida pelo formulário do site ainda.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {recentContacts.map((contact) => (
                <li key={contact.id}>
                  <button
                    type="button"
                    onClick={() => onOpenContacts(contact.id)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left hover:bg-muted/40 transition-colors duration-150 ease-out cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {contact.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {contact.area}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs tabular-nums text-muted-foreground">
                        {formatDatePtBr(contact.createdAt)}
                      </span>
                      <ContactStatusBadge status={contact.status} />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
