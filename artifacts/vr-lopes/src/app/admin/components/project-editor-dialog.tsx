"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ImageIcon,
  Loader2,
  Save,
  Star,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  EMPTY_PROJECT,
  PROJECT_STATUSES,
  type Project,
  type ProjectInput,
  type ProjectStatus,
} from "@/data/project";
import { createProject, updateProject } from "../project-actions";
import {
  ADMIN_BUTTON_PRIMARY,
  ADMIN_BUTTON_SECONDARY,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SELECT_CLASS,
  ADMIN_TEXTAREA_CLASS,
} from "./admin-primitives";

interface ProjectEditorDialogProps {
  open: boolean;
  editing: Project | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => Promise<void>;
}

type UploadResult =
  | { success: true; data: { url: string } }
  | { success: false; error: string };

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function splitComma(value: string): string[] {
  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function ProjectEditorDialog({
  open,
  editing,
  onOpenChange,
  onSaved,
}: ProjectEditorDialogProps) {
  const [draft, setDraft] = useState<ProjectInput>({ ...EMPTY_PROJECT });
  const [categoriesText, setCategoriesText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setUploadError(null);
    setUploadProgress(null);

    if (editing) {
      const {
        id: _id,
        createdAt: _createdAt,
        updatedAt: _updatedAt,
        ...input
      } = editing;
      setDraft(input);
      setCategoriesText(editing.category.join(", "));
      setFeaturesText(editing.features.join("\n"));
      setImages([...editing.images]);
    } else {
      setDraft({ ...EMPTY_PROJECT });
      setCategoriesText("");
      setFeaturesText("");
      setImages([]);
    }
  }, [open, editing]);

  const uploadingImages = uploadProgress !== null;

  const handleTitleChange = (title: string) => {
    setDraft((current) => ({
      ...current,
      title,
      slug: editing ? current.slug : slugify(title),
    }));
  };

  const handleRegenerateSlug = () => {
    if (!draft.title.trim()) return;
    setDraft((current) => ({
      ...current,
      slug: slugify(current.title),
    }));
  };

  const handleImageFiles = async (selectedFiles: File[] | FileList) => {
    const files = Array.from(selectedFiles);
    if (files.length === 0) return;

    const remainingSlots = 120 - images.length;
    if (remainingSlots <= 0) {
      toast.error("Limite de 120 fotos atingido para esta obra.");
      return;
    }

    const filesToUpload = files.slice(0, remainingSlots);
    if (filesToUpload.length < files.length) {
      toast.info(`Apenas as primeiras ${remainingSlots} fotos foram selecionadas.`);
    }

    setUploadError(null);
    setUploadProgress({ current: 0, total: filesToUpload.length });

    let failedCount = 0;
    const uploadedUrls: string[] = [];

    try {
      for (let idx = 0; idx < filesToUpload.length; idx += 1) {
        setUploadProgress({ current: idx + 1, total: filesToUpload.length });
        const formData = new FormData();
        formData.append("file", filesToUpload[idx]);

        let result: UploadResult | null = null;
        try {
          const response = await fetch("/api/admin/upload", {
            method: "POST",
            body: formData,
            credentials: "same-origin",
          });
          const body: unknown = await response.json().catch(() => null);
          if (body && typeof body === "object" && "success" in body) {
            result = body as UploadResult;
          }
        } catch {
          failedCount += 1;
          continue;
        }

        if (!result || !result.success) {
          failedCount += 1;
          if (result && !result.success) {
            setUploadError(result.error);
          }
          continue;
        }

        uploadedUrls.push(result.data.url);
      }

      if (uploadedUrls.length > 0) {
        setImages((current) => [...current, ...uploadedUrls]);
        toast.success(
          uploadedUrls.length === 1
            ? "1 foto enviada."
            : `${uploadedUrls.length} fotos enviadas.`,
        );
      }

      if (failedCount > 0 && uploadedUrls.length === 0) {
        setUploadError(
          (prev) => prev || "Não foi possível enviar as imagens selecionadas.",
        );
      } else if (failedCount > 0) {
        setUploadError(
          `${failedCount} arquivo(s) não puderam ser enviados. Os demais foram mantidos.`,
        );
      }
    } finally {
      setUploadProgress(null);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    setImages((current) => {
      const copy = [...current];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
  };

  const setAsCover = (index: number) => {
    if (index <= 0 || index >= images.length) return;
    setImages((current) => {
      const copy = [...current];
      const [selected] = copy.splice(index, 1);
      return [selected, ...copy];
    });
  };

  const removeImage = (index: number) => {
    setImages((current) => current.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    const payload: ProjectInput = {
      ...draft,
      slug: draft.slug.trim() || slugify(draft.title),
      style: draft.style.trim(),
      category: splitComma(categoriesText),
      features: splitLines(featuresText),
      images,
      youtubeUrl: draft.youtubeUrl?.trim() || "",
      tour360Url: draft.tour360Url?.trim() || "",
      tagDestaque: draft.tagDestaque?.trim() || "",
    };

    try {
      const result = editing
        ? await updateProject(editing.id, payload)
        : await createProject(payload);

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(editing ? "Obra atualizada." : "Obra publicada no catálogo.");
      onOpenChange(false);
      await onSaved();
    } finally {
      setSaving(false);
    }
  };

  const slugPreview = useMemo(
    () => draft.slug.trim() || slugify(draft.title) || "slug-da-obra",
    [draft.slug, draft.title],
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!saving && !uploadingImages) onOpenChange(next);
      }}
    >
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 gap-0 overflow-hidden rounded-sm border-border bg-card sm:rounded-sm flex flex-col">
        <DialogHeader className="border-b border-border bg-background px-6 py-4 text-left shrink-0">
          <DialogTitle className="font-display text-lg font-semibold text-foreground pr-8">
            {editing ? `Editar obra: ${editing.title}` : "Cadastrar obra"}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
            <fieldset className="space-y-4">
              <legend className="w-full border-b border-border pb-2 font-display text-sm font-semibold text-foreground">
                Identificação
              </legend>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="project-title" className={ADMIN_LABEL_CLASS}>
                    Título *
                  </label>
                  <input
                    id="project-title"
                    required
                    maxLength={160}
                    placeholder="Ex.: Residência Alphaville Manaus"
                    value={draft.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className={ADMIN_INPUT_CLASS}
                    autoFocus
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="project-slug" className="text-xs font-medium text-foreground">
                      Slug da URL *
                    </label>
                    <button
                      type="button"
                      onClick={handleRegenerateSlug}
                      className="text-xs font-medium text-primary hover:underline cursor-pointer"
                    >
                      Gerar do título
                    </button>
                  </div>
                  <input
                    id="project-slug"
                    required
                    maxLength={180}
                    pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                    placeholder="residencia-alphaville-manaus"
                    value={draft.slug}
                    onChange={(e) =>
                      setDraft((current) => ({ ...current, slug: e.target.value }))
                    }
                    className={`${ADMIN_INPUT_CLASS} font-mono text-xs`}
                  />
                  <p className="mt-1 text-xs font-mono text-muted-foreground truncate">
                    /projetos/{slugPreview}
                  </p>
                </div>

                <div>
                  <label htmlFor="project-status" className={ADMIN_LABEL_CLASS}>
                    Status *
                  </label>
                  <select
                    id="project-status"
                    value={draft.status}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        status: e.target.value as ProjectStatus,
                      }))
                    }
                    className={ADMIN_SELECT_CLASS}
                  >
                    {PROJECT_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="project-style" className={ADMIN_LABEL_CLASS}>
                    Estilo arquitetônico *
                  </label>
                  <input
                    id="project-style"
                    required
                    maxLength={120}
                    placeholder="Ex.: Contemporâneo, Moderno, Industrial"
                    value={draft.style}
                    onChange={(e) =>
                      setDraft((current) => ({ ...current, style: e.target.value }))
                    }
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="project-categories" className={ADMIN_LABEL_CLASS}>
                    Categorias (separadas por vírgula) *
                  </label>
                  <input
                    id="project-categories"
                    required
                    placeholder="Ex.: Residencial, Alto Padrão"
                    value={categoriesText}
                    onChange={(e) => setCategoriesText(e.target.value)}
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="project-location" className={ADMIN_LABEL_CLASS}>
                    Localização *
                  </label>
                  <input
                    id="project-location"
                    required
                    maxLength={160}
                    placeholder="Ex.: Ponta Negra, Manaus - AM"
                    value={draft.location}
                    onChange={(e) =>
                      setDraft((current) => ({ ...current, location: e.target.value }))
                    }
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="project-tag" className={ADMIN_LABEL_CLASS}>
                    Selo de destaque (opcional)
                  </label>
                  <input
                    id="project-tag"
                    maxLength={80}
                    placeholder="Ex.: Lançamento, Exclusivo"
                    value={draft.tagDestaque || ""}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        tagDestaque: e.target.value,
                      }))
                    }
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="w-full border-b border-border pb-2 font-display text-sm font-semibold text-foreground">
                Medidas e ambientes
              </legend>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label htmlFor="project-area" className={ADMIN_LABEL_CLASS}>
                    Área construída (m²) *
                  </label>
                  <input
                    id="project-area"
                    required
                    type="number"
                    min={0}
                    step="any"
                    value={draft.area}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        area: Number(e.target.value),
                      }))
                    }
                    className={`${ADMIN_INPUT_CLASS} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="project-terrain-area" className={ADMIN_LABEL_CLASS}>
                    Área do terreno (m²) *
                  </label>
                  <input
                    id="project-terrain-area"
                    required
                    type="number"
                    min={0}
                    step="any"
                    value={draft.terrainArea}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        terrainArea: Number(e.target.value),
                      }))
                    }
                    className={`${ADMIN_INPUT_CLASS} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="project-terrain-width" className={ADMIN_LABEL_CLASS}>
                    Frente do lote (m) *
                  </label>
                  <input
                    id="project-terrain-width"
                    required
                    type="number"
                    min={0}
                    step="any"
                    value={draft.terrainWidth}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        terrainWidth: Number(e.target.value),
                      }))
                    }
                    className={`${ADMIN_INPUT_CLASS} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="project-floors" className={ADMIN_LABEL_CLASS}>
                    Pavimentos *
                  </label>
                  <input
                    id="project-floors"
                    required
                    type="number"
                    min={0}
                    step={1}
                    value={draft.pavimentos}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        pavimentos: Number(e.target.value),
                      }))
                    }
                    className={`${ADMIN_INPUT_CLASS} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="project-bedrooms" className={ADMIN_LABEL_CLASS}>
                    Quartos *
                  </label>
                  <input
                    id="project-bedrooms"
                    required
                    type="number"
                    min={0}
                    step={1}
                    value={draft.quartos}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        quartos: Number(e.target.value),
                      }))
                    }
                    className={`${ADMIN_INPUT_CLASS} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="project-suites" className={ADMIN_LABEL_CLASS}>
                    Suítes *
                  </label>
                  <input
                    id="project-suites"
                    required
                    type="number"
                    min={0}
                    step={1}
                    value={draft.suites}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        suites: Number(e.target.value),
                      }))
                    }
                    className={`${ADMIN_INPUT_CLASS} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="project-garage" className={ADMIN_LABEL_CLASS}>
                    Vagas de garagem *
                  </label>
                  <input
                    id="project-garage"
                    required
                    type="number"
                    min={0}
                    step={1}
                    value={draft.garagem}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        garagem: Number(e.target.value),
                      }))
                    }
                    className={`${ADMIN_INPUT_CLASS} tabular-nums`}
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="w-full border-b border-border pb-2 font-display text-sm font-semibold text-foreground">
                Descrição e diferenciais
              </legend>

              <div>
                <label htmlFor="project-description" className={ADMIN_LABEL_CLASS}>
                  Descrição *
                </label>
                <textarea
                  id="project-description"
                  required
                  maxLength={5000}
                  rows={4}
                  value={draft.description}
                  onChange={(e) =>
                    setDraft((current) => ({
                      ...current,
                      description: e.target.value,
                    }))
                  }
                  className={ADMIN_TEXTAREA_CLASS}
                />
              </div>

              <div>
                <label htmlFor="project-features" className={ADMIN_LABEL_CLASS}>
                  Diferenciais (um por linha)
                </label>
                <textarea
                  id="project-features"
                  rows={4}
                  placeholder={"Piscina com borda infinita\nÁrea gourmet integrada\nEnergia solar fotovoltaica"}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className={ADMIN_TEXTAREA_CLASS}
                />
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="w-full border-b border-border pb-2 font-display text-sm font-semibold text-foreground">
                Mídia externa
              </legend>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="project-youtube-url" className={ADMIN_LABEL_CLASS}>
                    Vídeo do YouTube (opcional)
                  </label>
                  <input
                    id="project-youtube-url"
                    type="url"
                    maxLength={2048}
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={draft.youtubeUrl}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        youtubeUrl: e.target.value,
                      }))
                    }
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="project-tour-url" className={ADMIN_LABEL_CLASS}>
                    Tour 360 HTTPS (opcional)
                  </label>
                  <input
                    id="project-tour-url"
                    type="url"
                    maxLength={2048}
                    placeholder="https://..."
                    value={draft.tour360Url}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        tour360Url: e.target.value,
                      }))
                    }
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="w-full border-b border-border pb-2 font-display text-sm font-semibold text-foreground">
                Galeria de fotos ({images.length}/120)
              </legend>

              <div>
                <input
                  id="project-images-input"
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="sr-only"
                  onChange={(event) => {
                    if (event.target.files) void handleImageFiles(event.target.files);
                  }}
                />
                <button
                  type="button"
                  disabled={uploadingImages || saving}
                  onClick={() => imageInputRef.current?.click()}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    void handleImageFiles(event.dataTransfer.files);
                  }}
                  className="flex min-h-28 w-full flex-col items-center justify-center rounded-sm border border-dashed border-border bg-background px-6 py-6 text-center transition-colors duration-150 ease-out hover:border-primary hover:bg-muted/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {uploadingImages ? (
                    <Loader2 size={20} className="animate-spin text-primary" />
                  ) : (
                    <Upload size={20} className="text-muted-foreground" />
                  )}
                  <span className="mt-2 text-sm font-medium text-foreground">
                    {uploadProgress
                      ? `Enviando ${uploadProgress.current} de ${uploadProgress.total}...`
                      : "Selecionar ou arrastar fotos"}
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    JPG, PNG ou WEBP até 8 MB por arquivo. A primeira foto é a capa.
                  </span>
                </button>

                {uploadError ? (
                  <p role="alert" className="mt-2 text-xs text-red-700">
                    {uploadError}
                  </p>
                ) : null}
              </div>

              {images.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {images.map((src, index) => (
                    <div
                      key={`${src}-${index}`}
                      className="rounded-sm border border-border bg-background overflow-hidden flex flex-col"
                    >
                      <div className="relative h-24 bg-muted">
                        <img
                          src={src}
                          alt={`Foto ${index + 1}`}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLElement).style.opacity = "0.25";
                          }}
                        />
                        <span className="absolute left-1.5 top-1.5 rounded-sm bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
                          {index === 0 ? "Capa" : `#${index + 1}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          disabled={uploadingImages || saving}
                          aria-label={`Remover foto ${index + 1}`}
                          className="absolute right-1.5 top-1.5 rounded-sm bg-secondary/90 p-1 text-secondary-foreground hover:bg-destructive transition-colors duration-150 ease-out cursor-pointer"
                        >
                          <X size={12} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-1 border-t border-border px-1.5 py-1 bg-card">
                        <div className="flex items-center gap-0.5">
                          <button
                            type="button"
                            disabled={index === 0 || saving}
                            onClick={() => moveImage(index, -1)}
                            aria-label={`Mover foto ${index + 1} para esquerda`}
                            className="rounded-sm p-1 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowLeft size={12} />
                          </button>
                          <button
                            type="button"
                            disabled={index === images.length - 1 || saving}
                            onClick={() => moveImage(index, 1)}
                            aria-label={`Mover foto ${index + 1} para direita`}
                            className="rounded-sm p-1 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowRight size={12} />
                          </button>
                        </div>

                        {index > 0 ? (
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => setAsCover(index)}
                            title="Definir como capa"
                            className="inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                          >
                            <Star size={11} aria-hidden="true" />
                            <span>Capa</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium text-primary">
                            <ImageIcon size={11} aria-hidden="true" />
                            <span>Principal</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </fieldset>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border bg-background px-6 py-4 sm:flex-row sm:justify-end shrink-0">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              disabled={saving || uploadingImages}
              className={ADMIN_BUTTON_SECONDARY}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || uploadingImages}
              className={`${ADMIN_BUTTON_PRIMARY} min-w-[160px]`}
            >
              {saving ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save size={15} aria-hidden="true" />
                  <span>{editing ? "Salvar alterações" : "Publicar obra"}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
