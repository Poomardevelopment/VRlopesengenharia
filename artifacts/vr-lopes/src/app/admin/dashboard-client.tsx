"use client";

import { useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Clock3,
  Edit3,
  ExternalLink,
  FolderKanban,
  Globe2,
  ImageIcon,
  LayoutGrid,
  List,
  Loader2,
  LogOut,
  MapPin,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  Trash2,
  Users,
  Video,
  X,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import {
  EMPTY_PROJECT,
  PROJECT_STATUSES,
  type Project,
  type ProjectInput,
  type ProjectStatus,
} from "@/data/project";
import { logout } from "./actions";
import {
  createProject,
  deleteProject,
  getAdminProjects,
  updateProject,
} from "./project-actions";
import type { AdminMember } from "./user-actions";
import { AdminTeamPanel } from "./team-panel";
import { SupabaseMigrationBanner } from "./supabase-migration-banner";
import type { AdminSessionUser } from "@/lib/security";

interface AdminDashboardClientProps {
  initialItems: Project[];
  initialError?: string;
  currentUser: AdminSessionUser;
  initialMembers: AdminMember[];
  supabaseMigrationAvailable?: boolean;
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

function lines(value: string): string[] {
  return value
    .split("\n")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function commaSeparated(value: string): string[] {
  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5";
const helperClass = "mt-1.5 block text-xs text-slate-400";

export function AdminDashboardClient({
  initialItems,
  initialError,
  currentUser,
  initialMembers,
  supabaseMigrationAvailable = false,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<"projetos" | "equipe">("projetos");
  const [items, setItems] = useState<Project[]>(initialItems);
  const [draft, setDraft] = useState<ProjectInput>({ ...EMPTY_PROJECT });
  const [editing, setEditing] = useState<Project | null>(null);
  const [categoriesText, setCategoriesText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [imagesText, setImagesText] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("todos");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const router = useRouter();

  // Metrics calculation
  const completedCount = items.filter((p) => p.status === "Concluído").length;
  const inProgressCount = items.filter((p) => p.status === "Em Obras").length;
  const readyCount = items.filter((p) => p.status === "Pronto para Construir").length;

  // Filtered projects
  const filteredItems = useMemo(() => {
    return items.filter((project) => {
      const matchesStatus =
        statusFilter === "todos" ? true : project.status === statusFilter;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query) ||
        project.style.toLowerCase().includes(query) ||
        project.category.some((cat) => cat.toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [items, statusFilter, searchQuery]);

  // Image previews from uploaded files
  const parsedImages = useMemo(() => {
    return lines(imagesText);
  }, [imagesText]);

  const openNew = () => {
    setEditing(null);
    setDraft({ ...EMPTY_PROJECT });
    setCategoriesText("");
    setFeaturesText("");
    setImagesText("");
    setFormOpen(true);
  };

  const openEdit = (project: Project) => {
    const { id: _id, ...input } = project;
    setEditing(project);
    setDraft(input);
    setCategoriesText(project.category.join(", "));
    setFeaturesText(project.features.join("\n"));
    setImagesText(project.images.join("\n"));
    setFormOpen(true);
  };

  const closeForm = () => {
    if (saving) return;
    setFormOpen(false);
    setEditing(null);
  };

  const refreshItems = async () => {
    const result = await getAdminProjects();
    if (!result.success) {
      toast.error(result.error);
      if (result.error === "Sessão expirada.") {
        router.push("/admin/login");
        router.refresh();
      }
      return;
    }
    setItems(result.data);
  };

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
    router.refresh();
  };

  const handleTitleChange = (title: string) => {
    setDraft((current) => ({
      ...current,
      title,
      slug: editing ? current.slug : slugify(title),
    }));
  };

  const handleRegenerateSlug = () => {
    if (draft.title) {
      setDraft((current) => ({
        ...current,
        slug: slugify(current.title),
      }));
      toast.info("Slug atualizado com base no título.");
    }
  };

  const handleImageFiles = async (selectedFiles: File[] | FileList) => {
    const files = Array.from(selectedFiles);
    if (files.length === 0) return;

    const remainingSlots = 120 - parsedImages.length;
    if (remainingSlots <= 0) {
      toast.error("Este projeto já atingiu o limite de 120 imagens.");
      return;
    }

    const filesToUpload = files.slice(0, remainingSlots);
    if (filesToUpload.length < files.length) {
      toast.info("Apenas as primeiras imagens foram selecionadas (limite de 120).");
    }

    setUploadingImages(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of filesToUpload) {
        const formData = new FormData();
        formData.append("file", file);
        let result: UploadResult | null = null;
        try {
          const response = await fetch("/api/admin/upload", {
            method: "POST",
            body: formData,
            credentials: "same-origin",
          });
          const responseBody: unknown = await response.json().catch(() => null);
          if (responseBody && typeof responseBody === "object" && "success" in responseBody) {
            result = responseBody as UploadResult;
          }
        } catch {
          toast.error("Não foi possível enviar a imagem. Tente novamente.");
          continue;
        }

        if (!result) {
          toast.error("Não foi possível enviar a imagem. Tente novamente.");
          continue;
        }

        if (!result.success) {
          toast.error(result.error);
          continue;
        }
        uploadedUrls.push(result.data.url);
      }

      if (uploadedUrls.length > 0) {
        setImagesText((current) => [...lines(current), ...uploadedUrls].join("\n"));
        toast.success(
          uploadedUrls.length === 1
            ? "Imagem enviada."
            : `${uploadedUrls.length} imagens enviadas.`,
        );
      }
    } finally {
      setUploadingImages(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    setImagesText((current) => lines(current).filter((_, itemIndex) => itemIndex !== index).join("\n"));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    const payload: ProjectInput = {
      ...draft,
      category: commaSeparated(categoriesText),
      features: lines(featuresText),
      images: lines(imagesText),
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

      toast.success(editing ? "Projeto atualizado com sucesso!" : "Projeto cadastrado com sucesso!");
      setFormOpen(false);
      setEditing(null);
      await refreshItems();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: Project) => {
    const confirmed = window.confirm(
      `Excluir o projeto “${project.title}”? Esta ação removerá o item do catálogo público.`,
    );
    if (!confirmed) return;

    setDeletingId(project.id);
    try {
      const result = await deleteProject(project.id);
      if (!result.success) {
        toast.error(result.error);
        return;
      }

      setItems((current) => current.filter((item) => item.id !== project.id));
      toast.success("Projeto excluído do catálogo.");
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case "Concluído":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Concluído
          </span>
        );
      case "Em Obras":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 border border-amber-200/80">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Em Obras
          </span>
        );
      case "Pronto para Construir":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 border border-blue-200/80">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Pronto p/ Construir
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col select-none">
      {/* ── Top Navbar ── */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
              <Building2 size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-slate-900 tracking-tight text-base sm:text-lg">
                  Gerenciador de Projetos
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                  Admin Console
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Logged-in member indicator */}
            <div
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-xs font-semibold text-emerald-700"
              title={currentUser.email}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="max-w-[160px] truncate">{currentUser.name}</span>
            </div>

            {/* View public site */}
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-primary hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors"
              title="Abrir site público em nova aba"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">Ver Site Público</span>
            </Link>

            {/* Logout button */}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 rounded-lg border border-slate-200 transition-colors cursor-pointer"
            >
              <LogOut size={14} />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Content Container ── */}
      <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ── Navigation Tabs: Projetos / Equipe ── */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("projetos")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "projetos"
                ? "bg-primary text-white shadow-xs"
                : "text-slate-600 hover:bg-white hover:text-slate-900"
            }`}
          >
            <FolderKanban size={16} />
            <span>Projetos</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                activeTab === "projetos"
                  ? "bg-white/20 text-white"
                  : "bg-slate-200/80 text-slate-600"
              }`}
            >
              {items.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("equipe")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "equipe"
                ? "bg-primary text-white shadow-xs"
                : "text-slate-600 hover:bg-white hover:text-slate-900"
            }`}
          >
            <Users size={16} />
            <span>Equipe &amp; Acesso</span>
          </button>
        </div>

        {activeTab === "equipe" ? (
          <AdminTeamPanel currentUser={currentUser} initialMembers={initialMembers} />
        ) : (
        <>
        {supabaseMigrationAvailable && (
          <SupabaseMigrationBanner onComplete={refreshItems} />
        )}
        {initialError && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>{initialError}</span>
            </div>
            <button
              onClick={refreshItems}
              className="text-xs font-semibold text-amber-900 underline hover:no-underline"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* ── Hero / Overview Title Strip ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/60">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
              Gerenciamento & Catálogo
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Adicione, edite ou gerencie os projetos que aparecem no site público.
            </p>
          </div>

          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary/90 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/30 cursor-pointer w-fit shrink-0"
          >
            <Plus size={18} />
            <span>Novo</span>
          </button>
        </div>

        {/* ── Metrics Cards Strip ── */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <article className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Geral</p>
              <strong className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 block">
                {items.length}
              </strong>
              <span className="text-[11px] text-slate-500 mt-0.5 block">Projetos no catálogo</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
              <FolderKanban size={22} />
            </div>
          </article>

          <article className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Concluídos</p>
              <strong className="text-2xl sm:text-3xl font-bold text-emerald-700 mt-1 block">
                {completedCount}
              </strong>
              <span className="text-[11px] text-emerald-600/80 mt-0.5 block">Obras finalizadas</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <CheckCircle2 size={22} />
            </div>
          </article>

          <article className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Em Obras</p>
              <strong className="text-2xl sm:text-3xl font-bold text-amber-700 mt-1 block">
                {inProgressCount}
              </strong>
              <span className="text-[11px] text-amber-600/80 mt-0.5 block">Execução ativa</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0">
              <Clock3 size={22} />
            </div>
          </article>

          <article className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Prontos p/ Construir</p>
              <strong className="text-2xl sm:text-3xl font-bold text-blue-700 mt-1 block">
                {readyCount}
              </strong>
              <span className="text-[11px] text-blue-600/80 mt-0.5 block">Projetos prontos</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
              <Sparkles size={22} />
            </div>
          </article>
        </section>

        {/* ── Search, Filters & View Mode Bar ── */}
        <section className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Buscar por título, localização, estilo ou categoria..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* View Mode & Refresh */}
            <div className="flex items-center gap-2 self-end md:self-auto">
              <button
                type="button"
                onClick={refreshItems}
                className="p-2 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors cursor-pointer"
                title="Atualizar lista"
              >
                <RefreshCw size={16} />
              </button>

              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${viewMode === "grid"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                    }`}
                >
                  <LayoutGrid size={15} />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${viewMode === "list"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                    }`}
                >
                  <List size={15} />
                  <span>Lista</span>
                </button>
              </div>
            </div>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
            {[
              { id: "todos", label: "Todos", count: items.length },
              { id: "Concluído", label: "Concluídos", count: completedCount },
              { id: "Em Obras", label: "Em Obras", count: inProgressCount },
              { id: "Pronto para Construir", label: "Prontos p/ Construir", count: readyCount },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${statusFilter === tab.id
                  ? "bg-primary text-white shadow-xs shadow-primary/25"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                  }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${statusFilter === tab.id
                    ? "bg-white/20 text-white"
                    : "bg-slate-200 text-slate-600"
                    }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}

            <span className="ml-auto text-xs text-slate-400 hidden sm:inline">
              Mostrando {filteredItems.length} de {items.length} projetos
            </span>
          </div>
        </section>

        {/* ── Catalog Section ── */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
            <FolderKanban className="mx-auto text-slate-300 mb-4" size={48} />
            <h3 className="text-lg font-bold text-slate-900">Nenhum projeto encontrado</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
              {searchQuery || statusFilter !== "todos"
                ? "Tente ajustar seus termos de busca ou filtros para localizar os itens."
                : "Seu catálogo está vazio no momento. Cadastre o primeiro projeto para publicá-lo."}
            </p>
            {(searchQuery || statusFilter !== "todos") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("todos");
                }}
                className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Limpar Filtros
              </button>
            )}
          </div>
        ) : viewMode === "grid" ? (
          /* Grid View Mode */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((project) => (
              <article
                key={project.id}
                className="group bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Card Image Cover */}
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    {project.images[0] ? (
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          // Fallback on image error
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-slate-300">
                        <ImageIcon size={40} />
                      </div>
                    )}

                    {/* Gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

                    {/* Top Status & Tag badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                      {project.tagDestaque ? (
                        <span className="bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs uppercase tracking-wider">
                          {project.tagDestaque}
                        </span>
                      ) : (
                        <div />
                      )}
                      <div>{getStatusBadge(project.status)}</div>
                    </div>

                    {/* Bottom Image counter */}
                    {project.images.length > 1 && (
                      <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-md">
                        +{project.images.length - 1} fotos
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    {/* Category pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.category.map((cat, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 text-slate-600 text-[11px] font-semibold px-2 py-0.5 rounded-md"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    {/* Project Title */}
                    <h3 className="font-display font-bold text-slate-900 text-lg leading-snug group-hover:text-primary transition-colors line-clamp-1">
                      {project.title}
                    </h3>

                    {/* Location & Style */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin size={14} className="text-slate-400 shrink-0" />
                      <span className="truncate">{project.location}</span>
                      <span className="text-slate-300">·</span>
                      <span className="truncate text-slate-400">{project.style}</span>
                    </div>

                    {/* Key Metrics Chips */}
                    <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-100 text-center text-xs">
                      <div className="bg-slate-50 rounded-lg py-1.5">
                        <span className="text-[10px] uppercase text-slate-400 block">Área</span>
                        <strong className="font-bold text-slate-700">{project.area}m²</strong>
                      </div>
                      <div className="bg-slate-50 rounded-lg py-1.5">
                        <span className="text-[10px] uppercase text-slate-400 block">Quartos</span>
                        <strong className="font-bold text-slate-700">{project.quartos}</strong>
                      </div>
                      <div className="bg-slate-50 rounded-lg py-1.5">
                        <span className="text-[10px] uppercase text-slate-400 block">Suítes</span>
                        <strong className="font-bold text-slate-700">{project.suites}</strong>
                      </div>
                      <div className="bg-slate-50 rounded-lg py-1.5">
                        <span className="text-[10px] uppercase text-slate-400 block">Vagas</span>
                        <strong className="font-bold text-slate-700">{project.garagem}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-slate-400 truncate max-w-[140px]" title={project.slug}>
                    /{project.slug}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-primary hover:text-white border border-slate-200 hover:border-primary rounded-lg transition-colors cursor-pointer shadow-2xs"
                    >
                      <Edit3 size={13} />
                      <span>Editar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(project)}
                      disabled={deletingId === project.id}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                      title="Excluir projeto"
                    >
                      {deletingId === project.id ? (
                        <Loader2 size={15} className="animate-spin text-red-600" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* List Table View Mode */
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase font-bold text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3.5">Projeto</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Localização</th>
                    <th className="px-4 py-3.5">Área</th>
                    <th className="px-4 py-3.5">Ambientes</th>
                    <th className="px-5 py-3.5 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredItems.map((project) => (
                    <tr key={project.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200/80">
                            {project.images[0] ? (
                              <img
                                src={project.images[0]}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-300">
                                <ImageIcon size={18} />
                              </div>
                            )}
                          </div>
                          <div>
                            <strong className="font-bold text-slate-900 block">{project.title}</strong>
                            <span className="text-xs font-mono text-slate-400">/{project.slug}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">{getStatusBadge(project.status)}</td>
                      <td className="px-4 py-4 text-slate-600 text-xs">{project.location}</td>
                      <td className="px-4 py-4 text-slate-700 font-semibold text-xs">{project.area} m²</td>
                      <td className="px-4 py-4 text-xs text-slate-500">
                        {project.quartos}Q · {project.suites}S · {project.garagem}V
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(project)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-primary hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                          >
                            <Edit3 size={14} />
                            <span>Editar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(project)}
                            disabled={deletingId === project.id}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                            title="Excluir"
                          >
                            {deletingId === project.id ? (
                              <Loader2 size={14} className="animate-spin text-red-600" />
                            ) : (
                              <Trash2 size={14} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        </>
        )}
      </div>

      {/* ── Modal: Novo / Editar Projeto (White Enterprise Aesthetic) ── */}
      {formOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs p-4 sm:p-6 lg:p-8 flex items-center justify-center">
          <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col my-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200/90 flex items-center justify-between bg-slate-50/50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  {editing ? <Edit3 size={20} /> : <Plus size={20} />}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {editing ? `Editar: ${editing.title}` : "Cadastrar Projeto"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Preencha para atualizar no site.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                aria-label="Fechar formulário"
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* ── Grupo 1: Identificação e Dados Principais ── */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-900 font-bold text-sm">
                  <Building2 size={16} className="text-primary" />
                  <span>1. Identificação Principal</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Título *</label>
                    <input
                      required
                      maxLength={160}
                      placeholder="Insira o nome do projeto"
                      value={draft.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      className={inputClass}
                      autoFocus
                    />
                  </div>

                  {/* <div>
                    <div className="flex items-center justify-between">
                      <label className={labelClass}>Slug da URL *</label>
                      <button
                        type="button"
                        onClick={handleRegenerateSlug}
                        className="text-[11px] text-primary hover:underline font-semibold cursor-pointer"
                      >
                        Gerar do título
                      </button>
                    </div>
                    <input
                      required
                      maxLength={180}
                      pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                      placeholder="residencia-alphaville-manaus"
                      value={draft.slug}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, slug: e.target.value }))
                      }
                      className={inputClass}
                    />
                    <span className={helperClass}>
                      URL pública: /projetos/{draft.slug || "slug-do-projeto"}
                    </span>
                  </div> */}

                  <div>
                    <label className={labelClass}>Status *</label>
                    <select
                      value={draft.status}
                      onChange={(e) =>
                        setDraft((current) => ({
                          ...current,
                          status: e.target.value as ProjectStatus,
                        }))
                      }
                      className={inputClass}
                    >
                      {PROJECT_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Categorias (separadas por vírgula) *</label>
                    <input
                      required
                      placeholder="Residencial, Mais Vendidos"
                      value={categoriesText}
                      onChange={(e) => setCategoriesText(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  {/* 
                  <div>
                    <label className={labelClass}>Estilo *</label>
                    <input
                      required
                      maxLength={120}
                      placeholder="Ex"
                      value={draft.style}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, style: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div> */}

                  <div>
                    <label className={labelClass}>Localização *</label>
                    <input
                      required
                      maxLength={160}
                      placeholder="Ex: Novo Aleixo, Manaus - AM"
                      value={draft.location}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, location: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Selo de Destaque (opcional)</label>
                    <input
                      maxLength={80}
                      placeholder="Ex: Exclusivo, Lançamento"
                      value={draft.tagDestaque || ""}
                      onChange={(e) =>
                        setDraft((current) => ({
                          ...current,
                          tagDestaque: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* ── Grupo 2: Medidas e Ambientes ── */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-900 font-bold text-sm">
                  <Layers size={16} className="text-primary" />
                  <span>2. Medidas Técnicas e Ambientes</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className={labelClass}>Área Construída (m²) *</label>
                    <input
                      required
                      type="number"
                      min={0}
                      step="any"
                      placeholder="350"
                      value={draft.area || ""}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, area: Number(e.target.value) }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Área Terreno (m²)</label>
                    <input
                      required
                      type="number"
                      min={0}
                      step="any"
                      placeholder="500"
                      value={draft.terrainArea || ""}
                      onChange={(e) =>
                        setDraft((current) => ({
                          ...current,
                          terrainArea: Number(e.target.value),
                        }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Frente Lote (m)</label>
                    <input
                      required
                      type="number"
                      min={0}
                      step="any"
                      placeholder="15"
                      value={draft.terrainWidth || ""}
                      onChange={(e) =>
                        setDraft((current) => ({
                          ...current,
                          terrainWidth: Number(e.target.value),
                        }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Pavimentos (0 se não se aplicar)</label>
                    <input
                      required
                      type="number"
                      min={0}
                      step={1}
                      placeholder="2"
                      value={draft.pavimentos || ""}
                      onChange={(e) =>
                        setDraft((current) => ({
                          ...current,
                          pavimentos: Number(e.target.value),
                        }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Quartos *</label>
                    <input
                      required
                      type="number"
                      min={0}
                      step={1}
                      placeholder="4"
                      value={draft.quartos || ""}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, quartos: Number(e.target.value) }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Suítes *</label>
                    <input
                      required
                      type="number"
                      min={0}
                      step={1}
                      placeholder="3"
                      value={draft.suites || ""}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, suites: Number(e.target.value) }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Vagas de Garagem *</label>
                    <input
                      required
                      type="number"
                      min={0}
                      step={1}
                      placeholder="2"
                      value={draft.garagem || ""}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, garagem: Number(e.target.value) }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* ── Grupo 3: Descrição e Diferenciais ── */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-900 font-bold text-sm">
                  <Sparkles size={16} className="text-primary" />
                  <span>3. Descrição e Diferenciais</span>
                </div>

                <div>
                  <label className={labelClass}>Descrição do Projeto *</label>
                  <textarea
                    required
                    maxLength={5000}
                    rows={4}
                    placeholder="Descreva o projeto..."
                    value={draft.description}
                    onChange={(e) =>
                      setDraft((current) => ({ ...current, description: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Diferenciais e Características (um por linha)</label>
                  <textarea
                    rows={4}
                    placeholder={"Piscina com borda infinita\nÁrea gourmet integrada\nEnergia solar fotovoltaica\nAutomação residencial completa"}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    className={inputClass}
                  />
                  <span className={helperClass}>
                    Cada linha digitada será exibida como um bullet de destaque na página de detalhes.
                  </span>
                </div>
              </div>

              {/* ── Grupo 4: Vídeo e Tour 360 ── */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-900 font-bold text-sm">
                  <Video size={16} className="text-primary" />
                  <span>4. Vídeo e Tour 360</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="project-youtube-url">
                      Vídeo do YouTube (opcional)
                    </label>
                    <input
                      id="project-youtube-url"
                      type="url"
                      maxLength={2048}
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={draft.youtubeUrl}
                      onChange={(e) =>
                        setDraft((current) => ({ ...current, youtubeUrl: e.target.value }))
                      }
                      className={inputClass}
                    />
                    <span className={helperClass}>
                      Aceita links watch, youtu.be, Shorts ou embed. O vídeo aparece na página pública.
                    </span>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="project-tour-url">
                      Tour 360 (opcional)
                    </label>
                    <div className="relative">
                      <Globe2
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-3 text-slate-400"
                      />
                      <input
                        id="project-tour-url"
                        type="url"
                        maxLength={2048}
                        placeholder="https://..."
                        value={draft.tour360Url}
                        onChange={(e) =>
                          setDraft((current) => ({ ...current, tour360Url: e.target.value }))
                        }
                        className={`${inputClass} pl-9`}
                      />
                    </div>
                    <span className={helperClass}>
                      Informe uma URL HTTPS. O botão abrirá o tour em uma nova aba.
                    </span>
                  </div>
                </div>
              </div>

              {/* ── Grupo 5: Imagens ── */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-900 font-bold text-sm">
                  <ImageIcon size={16} className="text-primary" />
                  <span>5. Imagens</span>
                </div>

                <div>
                  <span className={labelClass}>Imagens *</span>
                  <input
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
                    className="flex min-h-36 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-primary/70 hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {uploadingImages ? (
                      <Loader2 size={28} className="animate-spin text-primary" />
                    ) : (
                      <ImageIcon size={28} className="text-primary" />
                    )}
                    <span className="mt-3 text-sm font-bold text-slate-700">
                      {uploadingImages
                        ? "Enviando imagens..."
                        : "Clique para escolher ou arraste as imagens aqui"}
                    </span>
                    <span className="mt-1 text-xs text-slate-400">
                      JPG, PNG ou WEBP · até 8 MB por arquivo · máximo de 120 imagens
                    </span>
                  </button>
                  <span className={helperClass}>
                    A primeira imagem será usada como capa. O arquivo é enviado diretamente para o armazenamento seguro do projeto.
                  </span>
                </div>

                {/* Live Image Preview Thumbnails */}
                {parsedImages.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold text-slate-600 block mb-2">
                      Pré-visualização das fotos ({parsedImages.length}):
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                      {parsedImages.map((src, i) => (
                        <div
                          key={i}
                          className="relative h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden group shadow-2xs"
                        >
                          <img
                            src={src}
                            alt={`Preview ${i + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLElement).style.opacity = "0.3";
                            }}
                          />
                          <div className="absolute top-1 left-1 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-md">
                            {i === 0 ? "Capa" : `#${i + 1}`}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeImage(i)}
                            disabled={uploadingImages || saving}
                            aria-label={`Remover imagem ${i + 1}`}
                            className="absolute right-1 top-1 rounded-md bg-black/70 p-1 text-white opacity-0 transition group-hover:opacity-100 disabled:cursor-not-allowed"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ── Sticky Action Buttons ── */}
              <div className="pt-6 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary/90 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:shadow-lg disabled:opacity-60 cursor-pointer"
                >
                  {saving ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Salvando Projeto...</span>
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      <span>{editing ? "Salvar Alterações" : "Publicar Projeto"}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
