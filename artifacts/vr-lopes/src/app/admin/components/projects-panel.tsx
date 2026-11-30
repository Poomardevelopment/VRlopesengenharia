"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Copy,
  Edit3,
  ExternalLink,
  ImageIcon,
  LayoutGrid,
  List,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PROJECT_STATUSES, type Project, type ProjectStatus } from "@/data/project";
import {
  deleteProject,
  duplicateProject,
  updateProjectStatus,
} from "../project-actions";
import {
  ADMIN_BUTTON_GHOST,
  ADMIN_BUTTON_PRIMARY,
  ADMIN_BUTTON_SECONDARY,
  ADMIN_INPUT_CLASS,
  ADMIN_SELECT_CLASS,
  AdminConfirmDialog,
  AdminEmptyState,
  AdminSectionHeader,
  ProjectStatusBadge,
  formatAreaM2,
} from "./admin-primitives";
import { ProjectDetailSheet } from "./project-detail-sheet";

interface ProjectsPanelProps {
  projects: Project[];
  refreshing: boolean;
  initialFilter?: { status?: ProjectStatus; category?: string } | null;
  onClearInitialFilter?: () => void;
  onRefresh: () => Promise<void>;
  onProjectsChange: (next: Project[]) => void;
  onNewProject: () => void;
  onEditProject: (project: Project) => void;
}

type SortOption = "recent" | "area-desc" | "area-asc" | "title-asc";

export function ProjectsPanel({
  projects,
  refreshing,
  initialFilter,
  onClearInitialFilter,
  onRefresh,
  onProjectsChange,
  onNewProject,
  onEditProject,
}: ProjectsPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"todos" | ProjectStatus>("todos");
  const [categoryFilter, setCategoryFilter] = useState("todas");
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [inspectId, setInspectId] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [duplicatingId, setDuplicatingId] = useState<number | null>(null);
  const [statusBusyId, setStatusBusyId] = useState<number | null>(null);

  useEffect(() => {
    if (!initialFilter) return;
    if (initialFilter.status) setStatusFilter(initialFilter.status);
    else setStatusFilter("todos");
    if (initialFilter.category) setCategoryFilter(initialFilter.category);
    else setCategoryFilter("todas");
    onClearInitialFilter?.();
  }, [initialFilter, onClearInitialFilter]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const project of projects) {
      for (const cat of project.category) {
        if (cat.trim()) set.add(cat.trim());
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [projects]);

  const statusCounts = useMemo(() => {
    return {
      todos: projects.length,
      Concluído: projects.filter((p) => p.status === "Concluído").length,
      "Em Obras": projects.filter((p) => p.status === "Em Obras").length,
      "Pronto para Construir": projects.filter(
        (p) => p.status === "Pronto para Construir",
      ).length,
    };
  }, [projects]);

  const filtered = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const list = projects.filter((project) => {
      if (statusFilter !== "todos" && project.status !== statusFilter) return false;
      if (
        categoryFilter !== "todas" &&
        !project.category.some((c) => c.trim() === categoryFilter)
      ) {
        return false;
      }
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.slug.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query) ||
        project.style.toLowerCase().includes(query) ||
        project.category.some((cat) => cat.toLowerCase().includes(query))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "area-desc") return b.area - a.area;
      if (sortBy === "area-asc") return a.area - b.area;
      if (sortBy === "title-asc") return a.title.localeCompare(b.title, "pt-BR");
      return b.id - a.id;
    });
  }, [projects, searchQuery, statusFilter, categoryFilter, sortBy]);

  const inspectedProject = useMemo(
    () => projects.find((item) => item.id === inspectId) ?? null,
    [projects, inspectId],
  );

  const handleQuickStatus = async (project: Project, status: ProjectStatus) => {
    if (project.status === status) return;
    setStatusBusyId(project.id);
    const res = await updateProjectStatus(project.id, status);
    setStatusBusyId(null);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    onProjectsChange(
      projects.map((item) => (item.id === project.id ? { ...item, status } : item)),
    );
    toast.success(`Status alterado para ${status}.`);
  };

  const handleDuplicate = async (project: Project) => {
    setDuplicatingId(project.id);
    const res = await duplicateProject(project.id);
    setDuplicatingId(null);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    toast.success("Cópia criada no catálogo.");
    await onRefresh();
    if (res.data) {
      setInspectId(res.data.id);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!confirmDelete) return;
    setDeleting(true);
    const res = await deleteProject(confirmDelete.id);
    setDeleting(false);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    onProjectsChange(projects.filter((item) => item.id !== confirmDelete.id));
    if (inspectId === confirmDelete.id) setInspectId(null);
    setConfirmDelete(null);
    toast.success("Obra removida do catálogo.");
  };

  const hasFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== "todos" ||
    categoryFilter !== "todas";

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Obras"
        meta={`${projects.length} projeto(s) no catálogo público`}
        action={
          <>
            <button
              type="button"
              onClick={() => void onRefresh()}
              disabled={refreshing}
              className={ADMIN_BUTTON_SECONDARY}
              aria-label="Atualizar lista de obras"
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

      <section className="rounded-sm border border-border bg-card p-4 space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              aria-label="Buscar obras"
              placeholder="Buscar por nome, localização, estilo ou categoria"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`${ADMIN_INPUT_CLASS} pl-9 pr-8`}
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Limpar busca"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="w-full sm:w-48">
              <label htmlFor="projects-category-filter" className="sr-only">
                Filtrar por categoria
              </label>
              <select
                id="projects-category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className={ADMIN_SELECT_CLASS}
              >
                <option value="todas">Todas as categorias</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full sm:w-44">
              <label htmlFor="projects-sort" className="sr-only">
                Ordenar obras
              </label>
              <select
                id="projects-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className={ADMIN_SELECT_CLASS}
              >
                <option value="recent">Mais recentes</option>
                <option value="area-desc">Maior área (m²)</option>
                <option value="area-asc">Menor área (m²)</option>
                <option value="title-asc">Ordem alfabética</option>
              </select>
            </div>

            <div
              role="group"
              aria-label="Modo de visualização"
              className="inline-flex rounded-sm border border-border bg-background p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode("table")}
                aria-pressed={viewMode === "table"}
                className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer ${
                  viewMode === "table"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <List size={14} aria-hidden="true" />
                <span>Tabela</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid size={14} aria-hidden="true" />
                <span>Grade</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "todos", label: "Todos", count: statusCounts.todos },
                ...PROJECT_STATUSES.map((status) => ({
                  id: status,
                  label: status,
                  count: statusCounts[status],
                })),
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? "border-secondary bg-secondary text-secondary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums opacity-80">{tab.count}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs tabular-nums text-muted-foreground">
            {filtered.length} de {projects.length} exibida(s)
          </span>
        </div>
      </section>

      {filtered.length === 0 ? (
        <AdminEmptyState
          title={
            hasFilters
              ? "Nenhuma obra corresponde aos filtros"
              : "Catálogo sem obras cadastradas"
          }
          description={
            hasFilters
              ? "Ajuste a busca ou limpe os filtros de status e categoria."
              : "Cadastre a primeira obra para publicá-la no site da VR Lopes."
          }
          action={
            hasFilters ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("todos");
                  setCategoryFilter("todas");
                }}
                className={ADMIN_BUTTON_SECONDARY}
              >
                Limpar filtros
              </button>
            ) : (
              <button
                type="button"
                onClick={onNewProject}
                className={ADMIN_BUTTON_PRIMARY}
              >
                <Plus size={15} aria-hidden="true" />
                <span>Nova obra</span>
              </button>
            )
          }
        />
      ) : viewMode === "table" ? (
        <div className="overflow-hidden rounded-sm border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-medium text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Obra</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Localização</th>
                  <th className="px-4 py-3 font-medium text-right">Área</th>
                  <th className="px-4 py-3 font-medium text-right">Fotos</th>
                  <th className="px-4 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((project) => (
                  <tr
                    key={project.id}
                    onClick={() => setInspectId(project.id)}
                    className="cursor-pointer transition-colors duration-150 ease-out hover:bg-muted/40"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3 min-w-[220px]">
                        <div className="h-11 w-14 shrink-0 overflow-hidden rounded-sm border border-border bg-muted">
                          {project.images[0] ? (
                            <img
                              src={project.images[0]}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                              <ImageIcon size={16} />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-foreground max-w-[260px]">
                            {project.title}
                          </p>
                          <p className="truncate text-xs text-muted-foreground max-w-[260px]">
                            {project.category.length > 0
                              ? project.category.join(", ")
                              : "—"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <ProjectStatusBadge status={project.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground max-w-[200px]">
                      <p className="truncate text-foreground">{project.location || "—"}</p>
                      <p className="truncate">{project.style || "—"}</p>
                    </td>
                    <td className="px-4 py-3 text-right text-xs font-medium tabular-nums text-foreground whitespace-nowrap">
                      {formatAreaM2(project.area)}
                    </td>
                    <td className="px-4 py-3 text-right text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                      {project.images.length}
                    </td>
                    <td
                      className="px-4 py-3 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center justify-end gap-1">
                        <a
                          href={`/projetos/${project.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir ${project.title} no site público`}
                          className={ADMIN_BUTTON_GHOST}
                        >
                          <ExternalLink size={14} />
                        </a>
                        <button
                          type="button"
                          onClick={() => onEditProject(project)}
                          aria-label={`Editar ${project.title}`}
                          className={ADMIN_BUTTON_GHOST}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          type="button"
                          disabled={duplicatingId === project.id}
                          onClick={() => void handleDuplicate(project)}
                          aria-label={`Duplicar ${project.title}`}
                          className={ADMIN_BUTTON_GHOST}
                        >
                          <Copy size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(project)}
                          aria-label={`Excluir ${project.title}`}
                          className="inline-flex items-center justify-center rounded-sm px-2 py-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:bg-red-50 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between overflow-hidden rounded-sm border border-border bg-card"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setInspectId(project.id)}
                  className="relative block h-44 w-full bg-muted text-left cursor-pointer"
                >
                  {project.images[0] ? (
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <ImageIcon size={28} />
                    </div>
                  )}
                  <span className="absolute bottom-2 right-2 rounded-sm bg-secondary/90 px-2 py-0.5 text-xs font-medium tabular-nums text-secondary-foreground">
                    {project.images.length} foto(s)
                  </span>
                </button>

                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectId(project.id)}
                      className="text-left font-display text-base font-semibold text-foreground hover:text-primary transition-colors duration-150 ease-out line-clamp-1 cursor-pointer"
                    >
                      {project.title}
                    </button>
                    <ProjectStatusBadge status={project.status} />
                  </div>

                  <p className="truncate text-xs text-muted-foreground">
                    {project.location || "—"}
                  </p>

                  <dl className="grid grid-cols-4 gap-px overflow-hidden rounded-sm border border-border bg-border text-center text-xs">
                    <div className="bg-background py-1.5">
                      <dt className="text-[11px] text-muted-foreground">Área</dt>
                      <dd className="font-medium tabular-nums text-foreground">
                        {project.area > 0 ? `${project.area}m²` : "—"}
                      </dd>
                    </div>
                    <div className="bg-background py-1.5">
                      <dt className="text-[11px] text-muted-foreground">Quartos</dt>
                      <dd className="font-medium tabular-nums text-foreground">
                        {project.quartos}
                      </dd>
                    </div>
                    <div className="bg-background py-1.5">
                      <dt className="text-[11px] text-muted-foreground">Suítes</dt>
                      <dd className="font-medium tabular-nums text-foreground">
                        {project.suites}
                      </dd>
                    </div>
                    <div className="bg-background py-1.5">
                      <dt className="text-[11px] text-muted-foreground">Vagas</dt>
                      <dd className="font-medium tabular-nums text-foreground">
                        {project.garagem}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border bg-background px-4 py-2.5">
                <span className="truncate text-xs text-muted-foreground max-w-[160px]">
                  {project.category.length > 0 ? project.category.join(", ") : "—"}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEditProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out hover:bg-muted cursor-pointer"
                  >
                    <Edit3 size={12} aria-hidden="true" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(project)}
                    aria-label={`Excluir ${project.title}`}
                    className="rounded-sm p-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:bg-red-50 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ProjectDetailSheet
        project={inspectedProject}
        updatingStatus={statusBusyId === inspectedProject?.id}
        duplicating={duplicatingId === inspectedProject?.id}
        onClose={() => setInspectId(null)}
        onEdit={(project) => {
          setInspectId(null);
          onEditProject(project);
        }}
        onDuplicate={(project) => void handleDuplicate(project)}
        onDelete={(project) => setConfirmDelete(project)}
        onChangeStatus={(project, status) => void handleQuickStatus(project, status)}
      />

      <AdminConfirmDialog
        open={confirmDelete !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmDelete(null);
        }}
        title="Excluir obra do catálogo?"
        description={
          confirmDelete
            ? `A obra "${confirmDelete.title}" será removida do site público e suas imagens órfãs serão limpas do armazenamento.`
            : ""
        }
        confirmLabel="Excluir obra"
        busy={deleting}
        onConfirm={handleDeleteConfirmed}
      />
    </div>
  );
}
