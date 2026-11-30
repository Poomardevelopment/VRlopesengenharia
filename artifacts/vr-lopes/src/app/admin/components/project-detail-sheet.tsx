"use client";

import Link from "next/link";
import {
  Copy,
  Edit3,
  ExternalLink,
  Globe2,
  ImageIcon,
  Trash2,
  Video,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { PROJECT_STATUSES, type Project, type ProjectStatus } from "@/data/project";
import {
  ADMIN_BUTTON_DANGER,
  ADMIN_BUTTON_PRIMARY,
  ADMIN_BUTTON_SECONDARY,
  ProjectStatusBadge,
  formatAreaM2,
  formatDateTimePtBr,
} from "./admin-primitives";

interface ProjectDetailSheetProps {
  project: Project | null;
  updatingStatus: boolean;
  duplicating: boolean;
  onClose: () => void;
  onEdit: (project: Project) => void;
  onDuplicate: (project: Project) => void;
  onDelete: (project: Project) => void;
  onChangeStatus: (project: Project, status: ProjectStatus) => void;
}

export function ProjectDetailSheet({
  project,
  updatingStatus,
  duplicating,
  onClose,
  onEdit,
  onDuplicate,
  onDelete,
  onChangeStatus,
}: ProjectDetailSheetProps) {
  return (
    <Sheet open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-xl overflow-y-auto border-l border-border bg-card p-0"
      >
        {project ? (
          <div className="flex h-full flex-col">
            <SheetHeader className="border-b border-border px-6 py-5 text-left">
              <div className="flex items-start justify-between gap-3 pr-6">
                <div className="min-w-0">
                  <SheetTitle className="font-display text-lg font-semibold text-foreground">
                    {project.title}
                  </SheetTitle>
                  <p className="mt-1 text-xs text-muted-foreground truncate">
                    {project.location || "Localização não informada"}
                  </p>
                </div>
                <ProjectStatusBadge status={project.status} />
              </div>
            </SheetHeader>

            <div className="flex-1 space-y-6 px-6 py-5">
              <div className="overflow-hidden rounded-sm border border-border bg-muted">
                {project.images[0] ? (
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="h-52 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-40 items-center justify-center text-muted-foreground">
                    <ImageIcon size={28} />
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-border bg-background px-3 py-2 text-xs text-muted-foreground">
                  <span className="tabular-nums">{project.images.length} foto(s) na galeria</span>
                  <Link
                    href={`/projetos/${project.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary transition-colors duration-150 ease-out"
                  >
                    <span>Abrir página pública</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Alterar status rapidamente
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PROJECT_STATUSES.map((status) => {
                    const active = project.status === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        disabled={updatingStatus}
                        onClick={() => onChangeStatus(project, status)}
                        className={`rounded-sm border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer disabled:opacity-50 ${
                          active
                            ? "border-secondary bg-secondary text-secondary-foreground"
                            : "border-border bg-background text-foreground hover:bg-muted"
                        }`}
                      >
                        {status}
                      </button>
                    );
                  })}
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border text-xs sm:grid-cols-3">
                <div className="bg-background p-3">
                  <dt className="text-muted-foreground">Área construída</dt>
                  <dd className="mt-1 font-medium tabular-nums text-foreground">
                    {formatAreaM2(project.area)}
                  </dd>
                </div>
                <div className="bg-background p-3">
                  <dt className="text-muted-foreground">Terreno</dt>
                  <dd className="mt-1 font-medium tabular-nums text-foreground">
                    {formatAreaM2(project.terrainArea)}
                  </dd>
                </div>
                <div className="bg-background p-3">
                  <dt className="text-muted-foreground">Frente do lote</dt>
                  <dd className="mt-1 font-medium tabular-nums text-foreground">
                    {project.terrainWidth > 0 ? `${project.terrainWidth} m` : "—"}
                  </dd>
                </div>
                <div className="bg-background p-3">
                  <dt className="text-muted-foreground">Pavimentos</dt>
                  <dd className="mt-1 font-medium tabular-nums text-foreground">
                    {project.pavimentos}
                  </dd>
                </div>
                <div className="bg-background p-3">
                  <dt className="text-muted-foreground">Quartos / Suítes</dt>
                  <dd className="mt-1 font-medium tabular-nums text-foreground">
                    {project.quartos} / {project.suites}
                  </dd>
                </div>
                <div className="bg-background p-3">
                  <dt className="text-muted-foreground">Vagas</dt>
                  <dd className="mt-1 font-medium tabular-nums text-foreground">
                    {project.garagem}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-muted-foreground">Localização</p>
                  <p className="mt-1 font-medium text-foreground">
                    {project.location || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Estilo</p>
                  <p className="mt-1 font-medium text-foreground">
                    {project.style || "—"}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-muted-foreground">Categorias</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {project.category.length > 0 ? (
                      project.category.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-sm border border-border bg-background px-2 py-0.5 text-xs text-foreground"
                        >
                          {cat}
                        </span>
                      ))
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </div>
                </div>
              </div>

              {(project.youtubeUrl || project.tour360Url) ? (
                <div className="flex flex-wrap gap-2">
                  {project.youtubeUrl ? (
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={ADMIN_BUTTON_SECONDARY}
                    >
                      <Video size={14} aria-hidden="true" />
                      <span>Ver vídeo</span>
                    </a>
                  ) : null}
                  {project.tour360Url ? (
                    <a
                      href={project.tour360Url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={ADMIN_BUTTON_SECONDARY}
                    >
                      <Globe2 size={14} aria-hidden="true" />
                      <span>Abrir Tour 360</span>
                    </a>
                  ) : null}
                </div>
              ) : null}

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground">Descrição</p>
                <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                  {project.description || "—"}
                </p>
              </div>

              {project.features.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Diferenciais ({project.features.length})
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-foreground">
                    {project.features.map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.updatedAt ? (
                <p className="text-xs text-muted-foreground tabular-nums">
                  Atualizado em {formatDateTimePtBr(project.updatedAt)}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background px-6 py-4">
              <button
                type="button"
                onClick={() => onDelete(project)}
                className={ADMIN_BUTTON_DANGER}
              >
                <Trash2 size={14} aria-hidden="true" />
                <span>Excluir</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={duplicating}
                  onClick={() => onDuplicate(project)}
                  className={ADMIN_BUTTON_SECONDARY}
                >
                  <Copy size={14} aria-hidden="true" />
                  <span>Duplicar</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(project)}
                  className={ADMIN_BUTTON_PRIMARY}
                >
                  <Edit3 size={14} aria-hidden="true" />
                  <span>Editar obra</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
