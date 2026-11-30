"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  ImageIcon,
  Loader2,
  MapPin,
  Minus,
  Play,
  Plus,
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
} from "@/data/project";
import { getYouTubeVideoId } from "@/lib/project-media";
import { createProject, updateProject } from "../project-actions";
import { shrinkImage } from "./shrink-image";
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

type EditorTab = "dados" | "medidas" | "diferenciais" | "midia";

type UploadResult =
  | { success: true; data: { url: string } }
  | { success: false; error: string };

interface LocationSuggestion {
  label: string;
  detail: string;
}

const CUSTOM_OPTION = "__custom__";

const STYLE_PRESETS = [
  "Contemporâneo",
  "Moderno",
  "Minimalista",
  "Neoclássico",
  "Tropical",
  "Industrial",
  "Corporativo",
  "Institucional",
] as const;

const CATEGORY_PRESETS = [
  "Residencial",
  "Alto Padrão",
  "Condomínios",
  "Obras Públicas",
  "Corporativo",
  "Industrial",
  "Reforma",
  "Mais Vendidos",
] as const;

const HIGHLIGHT_TAG_PRESETS = [
  "Destaque",
  "Lançamento",
  "Exclusivo",
  "Mais procurado",
  "Pronto para morar",
] as const;

const FEATURE_PRESETS = [
  "Piscina",
  "Área gourmet",
  "Energia solar",
  "Automação residencial",
  "Pé-direito duplo",
  "Churrasqueira",
  "Suíte master com closet",
  "Garagem coberta",
  "Poço artesiano",
  "Sistema de segurança",
  "Acabamento em porcelanato",
  "Paisagismo completo",
] as const;

const LOCAL_AMAZONAS_PLACES: LocationSuggestion[] = [
  { label: "Ponta Negra, Manaus - AM", detail: "Zona Oeste, Manaus" },
  { label: "Alphaville Manaus, Manaus - AM", detail: "Condomínio, Zona Oeste" },
  { label: "Adrianópolis, Manaus - AM", detail: "Zona Centro-Sul, Manaus" },
  { label: "Parque 10 de Novembro, Manaus - AM", detail: "Zona Centro-Sul, Manaus" },
  { label: "Tarumã, Manaus - AM", detail: "Zona Oeste, Manaus" },
  { label: "Dom Pedro, Manaus - AM", detail: "Zona Centro-Oeste, Manaus" },
  { label: "Flores, Manaus - AM", detail: "Zona Centro-Sul, Manaus" },
  { label: "Vieiralves, Manaus - AM", detail: "Nossa Sra. das Graças, Manaus" },
  { label: "Aleixo, Manaus - AM", detail: "Zona Centro-Sul, Manaus" },
  { label: "Novo Aleixo, Manaus - AM", detail: "Zona Norte, Manaus" },
  { label: "Cidade Nova, Manaus - AM", detail: "Zona Norte, Manaus" },
  { label: "Iranduba - AM", detail: "Região Metropolitana de Manaus" },
  { label: "Manacapuru - AM", detail: "Região Metropolitana de Manaus" },
  { label: "Presidente Figueiredo - AM", detail: "Amazonas" },
  { label: "Itacoatiara - AM", detail: "Amazonas" },
];

const TABS: Array<{ id: EditorTab; label: string }> = [
  { id: "dados", label: "Dados da obra" },
  { id: "medidas", label: "Medidas" },
  { id: "diferenciais", label: "Diferenciais" },
  { id: "midia", label: "Fotos e vídeo" },
];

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

function normalizeLink(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed.replace(/^http:\/\//i, "https://");
  }
  if (/^[a-z0-9.-]+\.[a-z]{2,}(?:\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

function RequiredMark() {
  return (
    <span className="ml-0.5 font-semibold text-red-600" aria-hidden="true">
      *
    </span>
  );
}

function RoomStepper({
  id,
  label,
  value,
  min = 0,
  max = 999,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  return (
    <div className="rounded-sm border border-border bg-background p-3">
      <label htmlFor={id} className="block text-xs font-medium text-foreground mb-2">
        {label}
      </label>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          aria-label={`Diminuir ${label.toLowerCase()}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-card text-foreground transition-colors duration-150 ease-out hover:bg-muted disabled:opacity-40 cursor-pointer"
        >
          <Minus size={14} />
        </button>
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={(e) => {
            const parsed = Number.parseInt(e.target.value, 10);
            onChange(Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : min);
          }}
          className="w-14 bg-transparent text-center font-display text-base font-semibold tabular-nums text-foreground outline-none"
        />
        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          aria-label={`Aumentar ${label.toLowerCase()}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-card text-foreground transition-colors duration-150 ease-out hover:bg-muted disabled:opacity-40 cursor-pointer"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export function ProjectEditorDialog({
  open,
  editing,
  onOpenChange,
  onSaved,
}: ProjectEditorDialogProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>("dados");
  const [draft, setDraft] = useState<ProjectInput>({ ...EMPTY_PROJECT });

  // Style select + custom
  const [styleChoice, setStyleChoice] = useState<string>(STYLE_PRESETS[0]);
  const [customStyle, setCustomStyle] = useState("");

  // Highlight tag select + custom
  const [tagChoice, setTagChoice] = useState<string>("");
  const [customTag, setCustomTag] = useState("");

  // Categories chips + custom
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategoryInput, setNewCategoryInput] = useState("");

  // Features chips + custom
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeatureInput, setNewFeatureInput] = useState("");

  // Location autocomplete (CEP or place name)
  const [locationFocused, setLocationFocused] = useState(false);
  const [remoteSuggestions, setRemoteSuggestions] = useState<LocationSuggestion[]>([]);
  const [searchingLocation, setSearchingLocation] = useState(false);
  const locationBlurTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Media
  const [images, setImages] = useState<string[]>([]);
  const [showTour360, setShowTour360] = useState(false);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [uploadProgress, setUploadProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  useEffect(() => {
    if (!open) return;
    setActiveTab("dados");
    setFieldErrors({});
    setUploadError(null);
    setUploadProgress(null);
    setNewCategoryInput("");
    setNewFeatureInput("");
    setRemoteSuggestions([]);

    if (editing) {
      const {
        id: _id,
        createdAt: _createdAt,
        updatedAt: _updatedAt,
        ...input
      } = editing;
      setDraft(input);
      setCategories([...editing.category]);
      setFeatures([...editing.features]);
      setImages([...editing.images]);
      setShowTour360(Boolean(editing.tour360Url?.trim()));

      if (STYLE_PRESETS.includes(editing.style as (typeof STYLE_PRESETS)[number])) {
        setStyleChoice(editing.style);
        setCustomStyle("");
      } else if (editing.style.trim()) {
        setStyleChoice(CUSTOM_OPTION);
        setCustomStyle(editing.style);
      } else {
        setStyleChoice(STYLE_PRESETS[0]);
        setCustomStyle("");
      }

      const existingTag = editing.tagDestaque?.trim() || "";
      if (!existingTag) {
        setTagChoice("");
        setCustomTag("");
      } else if (
        HIGHLIGHT_TAG_PRESETS.includes(
          existingTag as (typeof HIGHLIGHT_TAG_PRESETS)[number],
        )
      ) {
        setTagChoice(existingTag);
        setCustomTag("");
      } else {
        setTagChoice(CUSTOM_OPTION);
        setCustomTag(existingTag);
      }
    } else {
      setDraft({ ...EMPTY_PROJECT, style: STYLE_PRESETS[0] });
      setStyleChoice(STYLE_PRESETS[0]);
      setCustomStyle("");
      setTagChoice("");
      setCustomTag("");
      setCategories(["Residencial"]);
      setFeatures([]);
      setImages([]);
      setShowTour360(false);
    }
  }, [open, editing]);

  // Debounced live location/CEP lookup
  useEffect(() => {
    if (!open || !locationFocused) return;
    const query = draft.location.trim();
    if (query.length < 3) {
      setRemoteSuggestions([]);
      setSearchingLocation(false);
      return;
    }

    const digitsOnly = query.replace(/\D/g, "");
    const looksLikePartialCep = /^[\d\s.-]+$/.test(query) && digitsOnly.length < 8;
    if (looksLikePartialCep) {
      setRemoteSuggestions([]);
      setSearchingLocation(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearchingLocation(true);
      try {
        const res = await fetch(
          `/api/admin/location-search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal, credentials: "same-origin" },
        );
        if (!res.ok) return;
        const data = (await res.json()) as { suggestions?: LocationSuggestion[] };
        setRemoteSuggestions(Array.isArray(data.suggestions) ? data.suggestions : []);
      } catch {
        // Ignore aborted or offline lookup
      } finally {
        setSearchingLocation(false);
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [draft.location, locationFocused, open]);

  const localLocationMatches = useMemo(() => {
    const query = draft.location.trim().toLowerCase();
    if (!query) return LOCAL_AMAZONAS_PLACES.slice(0, 5);
    if (/^[\d\s.-]+$/.test(query)) return [];
    return LOCAL_AMAZONAS_PLACES.filter(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.detail.toLowerCase().includes(query),
    ).slice(0, 4);
  }, [draft.location]);

  const combinedLocationSuggestions = useMemo(() => {
    const merged: LocationSuggestion[] = [];
    const seen = new Set<string>();
    for (const item of [...remoteSuggestions, ...localLocationMatches]) {
      const key = item.label.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
    return merged.slice(0, 6);
  }, [remoteSuggestions, localLocationMatches]);

  const uploadingImages = uploadProgress !== null;

  const toggleCategory = (cat: string) => {
    setCategories((current) =>
      current.includes(cat)
        ? current.filter((item) => item !== cat)
        : [...current, cat],
    );
  };

  const addCustomCategory = () => {
    const clean = newCategoryInput.trim();
    if (!clean) return;
    if (!categories.some((c) => c.toLowerCase() === clean.toLowerCase())) {
      setCategories((current) => [...current, clean]);
    }
    setNewCategoryInput("");
  };

  const toggleFeature = (feat: string) => {
    setFeatures((current) =>
      current.includes(feat)
        ? current.filter((item) => item !== feat)
        : [...current, feat],
    );
  };

  const addCustomFeature = () => {
    const clean = newFeatureInput.trim();
    if (!clean) return;
    if (!features.some((f) => f.toLowerCase() === clean.toLowerCase())) {
      setFeatures((current) => [...current, clean]);
    }
    setNewFeatureInput("");
  };

  const removeFeature = (feat: string) => {
    setFeatures((current) => current.filter((item) => item !== feat));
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
        formData.append("file", await shrinkImage(filesToUpload[idx]));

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

  const normalizedYoutube = normalizeLink(draft.youtubeUrl);
  const youtubeVideoId = normalizedYoutube
    ? getYouTubeVideoId(normalizedYoutube)
    : null;
  const normalizedTour360 = normalizeLink(draft.tour360Url);

  const customSelectedCategories = categories.filter(
    (c) => !CATEGORY_PRESETS.includes(c as (typeof CATEGORY_PRESETS)[number]),
  );

  const resolvedStyle =
    styleChoice === CUSTOM_OPTION ? customStyle.trim() : styleChoice;
  const resolvedTag =
    tagChoice === CUSTOM_OPTION ? customTag.trim() : tagChoice;

  const validateStep = (tab: EditorTab): boolean => {
    const errors: Record<string, string> = {};

    if (tab === "dados") {
      if (!draft.title.trim()) errors.title = "Informe o nome da obra.";
      if (!draft.location.trim()) errors.location = "Informe a localização da obra.";
      if (!resolvedStyle) errors.style = "Informe o estilo arquitetônico.";
      if (categories.length === 0) errors.categories = "Selecione pelo menos uma categoria.";
    } else if (tab === "diferenciais") {
      if (!draft.description.trim()) {
        errors.description = "Escreva uma descrição para a obra.";
      }
    } else if (tab === "midia") {
      if (images.length === 0) errors.images = "Envie pelo menos uma foto da obra.";
      if (draft.youtubeUrl.trim() && !youtubeVideoId) {
        errors.youtubeUrl = "O link do YouTube não é válido.";
      }
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors((prev) => ({ ...prev, ...errors }));
      return false;
    }

    return true;
  };

  const tabIndex = TABS.findIndex((t) => t.id === activeTab);

  const handleNextStep = () => {
    if (!validateStep(activeTab)) return;
    const nextIdx = Math.min(TABS.length - 1, tabIndex + 1);
    setActiveTab(TABS[nextIdx].id);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const errors: Record<string, string> = {};
    if (!draft.title.trim()) errors.title = "Informe o nome da obra.";
    if (!draft.location.trim()) errors.location = "Informe a localização da obra.";
    if (!resolvedStyle) errors.style = "Informe o estilo arquitetônico.";
    if (categories.length === 0) errors.categories = "Selecione pelo menos uma categoria.";
    if (!draft.description.trim()) errors.description = "Escreva uma descrição para a obra.";
    if (images.length === 0) errors.images = "Envie pelo menos uma foto da obra.";
    if (draft.youtubeUrl.trim() && !youtubeVideoId) {
      errors.youtubeUrl = "O link do YouTube não é válido.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.title || errors.location || errors.style || errors.categories) {
        setActiveTab("dados");
      } else if (errors.description) {
        setActiveTab("diferenciais");
      } else {
        setActiveTab("midia");
      }
      toast.error(Object.values(errors)[0]);
      return;
    }

    setFieldErrors({});
    setSaving(true);

    const autoSlug =
      editing && editing.slug
        ? editing.slug
        : slugify(draft.title) || `obra-${Date.now().toString(36)}`;

    const payload: ProjectInput = {
      ...draft,
      title: draft.title.trim(),
      slug: autoSlug,
      style: resolvedStyle,
      location: draft.location.trim(),
      category: categories,
      features,
      images,
      youtubeUrl: normalizedYoutube,
      tour360Url: showTour360 ? normalizedTour360 : "",
      tagDestaque: resolvedTag,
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

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!saving && !uploadingImages) onOpenChange(next);
      }}
    >
      <DialogContent className="max-w-3xl max-h-[90vh] p-0 gap-0 overflow-hidden rounded-sm border-border bg-card sm:rounded-sm flex flex-col">
        <DialogHeader className="border-b border-border bg-background px-6 pt-5 pb-0 text-left shrink-0">
          <DialogTitle className="font-display text-lg font-semibold text-foreground pr-8">
            {editing ? `Editar obra: ${editing.title}` : "Cadastrar obra"}
          </DialogTitle>

          <div
            role="tablist"
            aria-label="Etapas do cadastro"
            className="mt-4 flex gap-1 overflow-x-auto"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative whitespace-nowrap px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.id === "midia" && images.length > 0 ? (
                    <span className="ml-1.5 text-xs tabular-nums text-muted-foreground">
                      ({images.length})
                    </span>
                  ) : null}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {activeTab === "dados" ? (
              <div className="space-y-5">
                <div>
                  <label htmlFor="project-title" className={ADMIN_LABEL_CLASS}>
                    Nome da obra
                    <RequiredMark />
                  </label>
                  <input
                    id="project-title"
                    maxLength={160}
                    placeholder="Ex.: Residência Alphaville Manaus"
                    value={draft.title}
                    onChange={(e) => {
                      clearFieldError("title");
                      setDraft((current) => ({ ...current, title: e.target.value }));
                    }}
                    aria-invalid={Boolean(fieldErrors.title)}
                    className={`${ADMIN_INPUT_CLASS} ${
                      fieldErrors.title ? "border-red-500 focus:border-red-500" : ""
                    }`}
                    autoFocus
                  />
                  {fieldErrors.title ? (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {fieldErrors.title}
                    </p>
                  ) : null}
                </div>

                <div>
                  <span className={ADMIN_LABEL_CLASS}>
                    Situação da obra
                    <RequiredMark />
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {PROJECT_STATUSES.map((status) => {
                      const active = draft.status === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() =>
                            setDraft((current) => ({ ...current, status }))
                          }
                          className={`rounded-sm border px-3 py-2 text-sm font-medium transition-colors duration-150 ease-out cursor-pointer ${
                            active
                              ? "border-secondary bg-secondary text-secondary-foreground"
                              : "border-border bg-card text-foreground hover:bg-muted"
                          }`}
                        >
                          {status}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="project-location" className={ADMIN_LABEL_CLASS}>
                    Localização (digite o bairro, cidade ou CEP)
                    <RequiredMark />
                  </label>
                  <div className="relative">
                    <MapPin
                      size={15}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      id="project-location"
                      maxLength={160}
                      autoComplete="off"
                      placeholder="Ex.: 69037-000 ou Ponta Negra, Manaus"
                      value={draft.location}
                      aria-invalid={Boolean(fieldErrors.location)}
                      onFocus={() => {
                        if (locationBlurTimeout.current) {
                          clearTimeout(locationBlurTimeout.current);
                        }
                        setLocationFocused(true);
                      }}
                      onBlur={() => {
                        locationBlurTimeout.current = setTimeout(() => {
                          setLocationFocused(false);
                        }, 180);
                      }}
                      onChange={(e) => {
                        clearFieldError("location");
                        setDraft((current) => ({
                          ...current,
                          location: e.target.value,
                        }));
                      }}
                      className={`${ADMIN_INPUT_CLASS} pl-9 pr-9 ${
                        fieldErrors.location ? "border-red-500 focus:border-red-500" : ""
                      }`}
                    />
                    {searchingLocation ? (
                      <Loader2
                        size={14}
                        className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-muted-foreground"
                      />
                    ) : null}
                  </div>
                  {fieldErrors.location ? (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {fieldErrors.location}
                    </p>
                  ) : null}

                  {locationFocused && combinedLocationSuggestions.length > 0 ? (
                    <ul
                      role="listbox"
                      aria-label="Sugestões de localização"
                      className="absolute left-0 right-0 z-20 mt-1 max-h-56 overflow-y-auto rounded-sm border border-border bg-card shadow-sm divide-y divide-border"
                    >
                      {combinedLocationSuggestions.map((item) => (
                        <li key={item.label}>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              clearFieldError("location");
                              setDraft((current) => ({
                                ...current,
                                location: item.label,
                              }));
                              setLocationFocused(false);
                            }}
                            className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors duration-150 ease-out hover:bg-muted cursor-pointer"
                          >
                            <MapPin
                              size={14}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-primary"
                            />
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-medium text-foreground">
                                {item.label}
                              </span>
                              {item.detail ? (
                                <span className="block truncate text-xs text-muted-foreground">
                                  {item.detail}
                                </span>
                              ) : null}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="project-style" className={ADMIN_LABEL_CLASS}>
                      Estilo arquitetônico
                      <RequiredMark />
                    </label>
                    <select
                      id="project-style"
                      value={styleChoice}
                      onChange={(e) => {
                        clearFieldError("style");
                        setStyleChoice(e.target.value);
                      }}
                      className={ADMIN_SELECT_CLASS}
                    >
                      {STYLE_PRESETS.map((style) => (
                        <option key={style} value={style}>
                          {style}
                        </option>
                      ))}
                      <option value={CUSTOM_OPTION}>Outro (personalizado)</option>
                    </select>
                    {styleChoice === CUSTOM_OPTION ? (
                      <input
                        aria-label="Estilo arquitetônico personalizado"
                        maxLength={120}
                        placeholder="Digite o estilo"
                        value={customStyle}
                        aria-invalid={Boolean(fieldErrors.style)}
                        onChange={(e) => {
                          clearFieldError("style");
                          setCustomStyle(e.target.value);
                        }}
                        className={`${ADMIN_INPUT_CLASS} ${
                          fieldErrors.style ? "border-red-500 focus:border-red-500" : ""
                        }`}
                      />
                    ) : null}
                    {fieldErrors.style ? (
                      <p role="alert" className="text-xs text-red-600">
                        {fieldErrors.style}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="project-tag" className={ADMIN_LABEL_CLASS}>
                      Selo de destaque (opcional)
                    </label>
                    <select
                      id="project-tag"
                      value={tagChoice}
                      onChange={(e) => setTagChoice(e.target.value)}
                      className={ADMIN_SELECT_CLASS}
                    >
                      <option value="">Sem selo</option>
                      {HIGHLIGHT_TAG_PRESETS.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                      <option value={CUSTOM_OPTION}>Outro (personalizado)</option>
                    </select>
                    {tagChoice === CUSTOM_OPTION ? (
                      <input
                        aria-label="Selo de destaque personalizado"
                        maxLength={80}
                        placeholder="Digite o texto do selo"
                        value={customTag}
                        onChange={(e) => setCustomTag(e.target.value)}
                        className={ADMIN_INPUT_CLASS}
                      />
                    ) : null}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className={ADMIN_LABEL_CLASS}>
                    Categorias
                    <RequiredMark />
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORY_PRESETS.map((cat) => {
                      const selected = categories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            clearFieldError("categories");
                            toggleCategory(cat);
                          }}
                          aria-pressed={selected}
                          className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer ${
                            selected
                              ? "border-secondary bg-secondary text-secondary-foreground"
                              : "border-border bg-background text-foreground hover:bg-muted"
                          }`}
                        >
                          {selected ? <Check size={12} aria-hidden="true" /> : null}
                          <span>{cat}</span>
                        </button>
                      );
                    })}

                    {customSelectedCategories.map((cat) => (
                      <span
                        key={cat}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-secondary bg-secondary px-2.5 py-1.5 text-xs font-medium text-secondary-foreground"
                      >
                        <span>{cat}</span>
                        <button
                          type="button"
                          onClick={() => toggleCategory(cat)}
                          aria-label={`Remover categoria ${cat}`}
                          className="hover:opacity-75 cursor-pointer"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>

                  {fieldErrors.categories ? (
                    <p role="alert" className="text-xs text-red-600">
                      {fieldErrors.categories}
                    </p>
                  ) : null}

                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      aria-label="Adicionar categoria personalizada"
                      maxLength={80}
                      placeholder="Adicionar outra categoria"
                      value={newCategoryInput}
                      onChange={(e) => setNewCategoryInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          clearFieldError("categories");
                          addCustomCategory();
                        }
                      }}
                      className={ADMIN_INPUT_CLASS}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        clearFieldError("categories");
                        addCustomCategory();
                      }}
                      className={`${ADMIN_BUTTON_SECONDARY} shrink-0`}
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Adicionar</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === "medidas" ? (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="project-area" className={ADMIN_LABEL_CLASS}>
                      Área construída
                    </label>
                    <div className="relative">
                      <input
                        id="project-area"
                        type="number"
                        min={0}
                        step="any"
                        placeholder="350"
                        value={draft.area > 0 ? draft.area : ""}
                        onChange={(e) =>
                          setDraft((current) => ({
                            ...current,
                            area: e.target.value ? Number(e.target.value) : 0,
                          }))
                        }
                        className={`${ADMIN_INPUT_CLASS} pr-10 tabular-nums`}
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                        m²
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="project-terrain-area" className={ADMIN_LABEL_CLASS}>
                      Área do terreno
                    </label>
                    <div className="relative">
                      <input
                        id="project-terrain-area"
                        type="number"
                        min={0}
                        step="any"
                        placeholder="500"
                        value={draft.terrainArea > 0 ? draft.terrainArea : ""}
                        onChange={(e) =>
                          setDraft((current) => ({
                            ...current,
                            terrainArea: e.target.value ? Number(e.target.value) : 0,
                          }))
                        }
                        className={`${ADMIN_INPUT_CLASS} pr-10 tabular-nums`}
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                        m²
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="project-terrain-width" className={ADMIN_LABEL_CLASS}>
                      Frente do lote
                    </label>
                    <div className="relative">
                      <input
                        id="project-terrain-width"
                        type="number"
                        min={0}
                        step="any"
                        placeholder="15"
                        value={draft.terrainWidth > 0 ? draft.terrainWidth : ""}
                        onChange={(e) =>
                          setDraft((current) => ({
                            ...current,
                            terrainWidth: e.target.value ? Number(e.target.value) : 0,
                          }))
                        }
                        className={`${ADMIN_INPUT_CLASS} pr-8 tabular-nums`}
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                        m
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className={ADMIN_LABEL_CLASS}>Cômodos e estrutura</p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <RoomStepper
                      id="project-floors"
                      label="Pavimentos"
                      value={draft.pavimentos}
                      onChange={(pavimentos) =>
                        setDraft((current) => ({ ...current, pavimentos }))
                      }
                    />
                    <RoomStepper
                      id="project-bedrooms"
                      label="Quartos"
                      value={draft.quartos}
                      onChange={(quartos) =>
                        setDraft((current) => ({ ...current, quartos }))
                      }
                    />
                    <RoomStepper
                      id="project-suites"
                      label="Suítes"
                      value={draft.suites}
                      onChange={(suites) =>
                        setDraft((current) => ({ ...current, suites }))
                      }
                    />
                    <RoomStepper
                      id="project-garage"
                      label="Vagas"
                      value={draft.garagem}
                      onChange={(garagem) =>
                        setDraft((current) => ({ ...current, garagem }))
                      }
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === "diferenciais" ? (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="project-description"
                      className="text-xs font-medium text-foreground"
                    >
                      Descrição da obra
                      <RequiredMark />
                    </label>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {draft.description.length}/5000
                    </span>
                  </div>
                  <textarea
                    id="project-description"
                    maxLength={5000}
                    rows={4}
                    placeholder="Descreva o conceito, padrão de acabamento e principais destaques da obra"
                    value={draft.description}
                    aria-invalid={Boolean(fieldErrors.description)}
                    onChange={(e) => {
                      clearFieldError("description");
                      setDraft((current) => ({
                        ...current,
                        description: e.target.value,
                      }));
                    }}
                    className={`${ADMIN_TEXTAREA_CLASS} ${
                      fieldErrors.description ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {fieldErrors.description ? (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {fieldErrors.description}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-3">
                  <span className={ADMIN_LABEL_CLASS}>
                    Diferenciais da obra ({features.length})
                  </span>

                  <div className="flex flex-wrap gap-2">
                    {FEATURE_PRESETS.map((preset) => {
                      const selected = features.includes(preset);
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => toggleFeature(preset)}
                          aria-pressed={selected}
                          className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer ${
                            selected
                              ? "border-secondary bg-secondary text-secondary-foreground"
                              : "border-border bg-background text-foreground hover:bg-muted"
                          }`}
                        >
                          {selected ? (
                            <Check size={12} aria-hidden="true" />
                          ) : (
                            <Plus size={12} aria-hidden="true" className="text-muted-foreground" />
                          )}
                          <span>{preset}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      aria-label="Adicionar diferencial personalizado"
                      maxLength={300}
                      placeholder="Escreva outro diferencial e aperte Enter"
                      value={newFeatureInput}
                      onChange={(e) => setNewFeatureInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomFeature();
                        }
                      }}
                      className={ADMIN_INPUT_CLASS}
                    />
                    <button
                      type="button"
                      onClick={addCustomFeature}
                      className={`${ADMIN_BUTTON_SECONDARY} shrink-0`}
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Adicionar</span>
                    </button>
                  </div>

                  {features.length > 0 ? (
                    <ul className="divide-y divide-border rounded-sm border border-border bg-background">
                      {features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center justify-between gap-3 px-3 py-2 text-sm text-foreground"
                        >
                          <span className="min-w-0 truncate">{feat}</span>
                          <button
                            type="button"
                            onClick={() => removeFeature(feat)}
                            aria-label={`Remover diferencial ${feat}`}
                            className="shrink-0 rounded-sm p-1 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                          >
                            <X size={14} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ) : null}

            {activeTab === "midia" ? (
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className={ADMIN_LABEL_CLASS}>
                    Fotos da obra ({images.length}/120)
                    <RequiredMark />
                  </span>

                  <input
                    id="project-images-input"
                    ref={imageInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="sr-only"
                    onChange={(event) => {
                      clearFieldError("images");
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
                      clearFieldError("images");
                      void handleImageFiles(event.dataTransfer.files);
                    }}
                    className={`flex min-h-24 w-full flex-col items-center justify-center rounded-sm border border-dashed bg-background px-6 py-5 text-center transition-colors duration-150 ease-out hover:border-primary hover:bg-muted/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${
                      fieldErrors.images ? "border-red-500" : "border-border"
                    }`}
                  >
                    {uploadingImages ? (
                      <Loader2 size={20} className="animate-spin text-primary" />
                    ) : (
                      <Upload size={20} className="text-muted-foreground" />
                    )}
                    <span className="mt-2 text-sm font-medium text-foreground">
                      {uploadProgress
                        ? `Enviando ${uploadProgress.current} de ${uploadProgress.total}...`
                        : "Escolher ou arrastar fotos"}
                    </span>
                    <span className="mt-0.5 text-xs text-muted-foreground">
                      JPG, PNG ou WEBP até 8 MB. A primeira foto fica como capa.
                    </span>
                  </button>

                  {fieldErrors.images ? (
                    <p role="alert" className="text-xs text-red-600">
                      {fieldErrors.images}
                    </p>
                  ) : null}

                  {uploadError ? (
                    <p role="alert" className="text-xs text-red-700">
                      {uploadError}
                    </p>
                  ) : null}

                  {images.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                      {images.map((src, index) => (
                        <div
                          key={`${src}-${index}`}
                          className="flex flex-col overflow-hidden rounded-sm border border-border bg-background"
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

                          <div className="flex items-center justify-between gap-1 border-t border-border bg-card px-1.5 py-1">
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
                                <span>Capa</span>
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="border-t border-border pt-5 space-y-3">
                  <label htmlFor="project-youtube-url" className={ADMIN_LABEL_CLASS}>
                    Vídeo no YouTube (opcional)
                  </label>
                  <input
                    id="project-youtube-url"
                    type="text"
                    maxLength={2048}
                    placeholder="Cole o link do vídeo (ex.: youtube.com/watch?v=...)"
                    value={draft.youtubeUrl}
                    onChange={(e) =>
                      setDraft((current) => ({
                        ...current,
                        youtubeUrl: e.target.value,
                      }))
                    }
                    className={ADMIN_INPUT_CLASS}
                  />

                  {youtubeVideoId ? (
                    <div className="flex items-center gap-3 rounded-sm border border-border bg-background p-2.5">
                      <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-sm bg-muted">
                        <img
                          src={`https://img.youtube.com/vi/${youtubeVideoId}/hqdefault.jpg`}
                          alt="Prévia do vídeo do YouTube"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                          <Play size={18} />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground">
                          Vídeo do YouTube pronto
                        </p>
                        <div className="mt-1 flex items-center gap-3">
                          <a
                            href={normalizedYoutube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                          >
                            <span>Abrir vídeo</span>
                            <ExternalLink size={12} aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((current) => ({ ...current, youtubeUrl: "" }))
                            }
                            className="text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                          >
                            Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : draft.youtubeUrl.trim() ? (
                    <p className="text-xs text-amber-800">
                      Link não reconhecido como vídeo do YouTube. Copie o endereço diretamente do YouTube.
                    </p>
                  ) : null}
                </div>

                <div className="border-t border-border pt-5">
                  {!showTour360 ? (
                    <button
                      type="button"
                      onClick={() => setShowTour360(true)}
                      className={ADMIN_BUTTON_SECONDARY}
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Adicionar visita virtual 360°</span>
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="project-tour-url"
                          className="text-xs font-medium text-foreground"
                        >
                          Visita virtual 360° (opcional)
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setDraft((current) => ({ ...current, tour360Url: "" }));
                            setShowTour360(false);
                          }}
                          className="text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          Remover
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <input
                          id="project-tour-url"
                          type="text"
                          maxLength={2048}
                          placeholder="Cole o link da visita 360°"
                          value={draft.tour360Url}
                          onChange={(e) =>
                            setDraft((current) => ({
                              ...current,
                              tour360Url: e.target.value,
                            }))
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                        {normalizedTour360 ? (
                          <a
                            href={normalizedTour360}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${ADMIN_BUTTON_SECONDARY} shrink-0`}
                          >
                            <ExternalLink size={14} aria-hidden="true" />
                            <span>Testar</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border bg-background px-6 py-4 sm:flex-row sm:items-center sm:justify-between shrink-0">
            <div className="flex items-center gap-3">
              {tabIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setActiveTab(TABS[tabIndex - 1].id)}
                  className={ADMIN_BUTTON_SECONDARY}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Anterior</span>
                </button>
              ) : (
                <span className="text-xs text-muted-foreground">
                  <span className="font-semibold text-red-600">*</span> Campo obrigatório
                </span>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                disabled={saving || uploadingImages}
                className={ADMIN_BUTTON_SECONDARY}
              >
                Cancelar
              </button>

              {tabIndex < TABS.length - 1 ? (
                <>
                  {editing ? (
                    <button
                      type="submit"
                      disabled={saving || uploadingImages}
                      className={ADMIN_BUTTON_SECONDARY}
                    >
                      {saving ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          <span>Salvando...</span>
                        </>
                      ) : (
                        <>
                          <Save size={15} aria-hidden="true" />
                          <span>Salvar</span>
                        </>
                      )}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className={`${ADMIN_BUTTON_PRIMARY} min-w-[140px]`}
                  >
                    <span>Próximo</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </>
              ) : (
                <button
                  type="submit"
                  disabled={saving || uploadingImages}
                  className={`${ADMIN_BUTTON_PRIMARY} min-w-[156px]`}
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
              )}
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
