"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { 
  X, 
  BedDouble, 
  Layers, 
  Ruler, 
  Maximize2, 
  MessageCircle, 
  Phone, 
  ChevronDown, 
  SlidersHorizontal, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Expand,
  CheckCircle2,
  ArrowRight,
  Compass,
  MapPin,
} from "lucide-react";
import type { Project } from "@/data/project";
import { optimizeProjectImage } from "@/lib/image-url";
import { useSiteSettings } from "@/components/site-settings-provider";
import { formatPhone, phoneHref, whatsappHref } from "@/lib/site-settings";

const TERRAIN_OPTIONS = ["Qualquer", "até 10m", "10m – 14m", "14m – 18m", "mais de 18m"];
const BEDROOM_OPTIONS = ["Qualquer", "2 quartos", "3 quartos", "4 quartos", "5+ quartos"];
const FLOOR_OPTIONS = ["Qualquer", "Térrea (1 pav.)", "Sobrado (2 pav.)", "3+ pavimentos"];
const STATUS_OPTIONS = ["Qualquer", "Concluído", "Em Obras", "Pronto para Construir"];
const MAX_VISIBLE_PAGES = 10;

function matchesTerrain(p: Project, opt: string) {
  if (opt === "Qualquer") return true;
  if (p.terrainWidth <= 0) return false;
  if (opt === "até 10m") return p.terrainWidth <= 10;
  if (opt === "10m – 14m") return p.terrainWidth > 10 && p.terrainWidth <= 14;
  if (opt === "14m – 18m") return p.terrainWidth > 14 && p.terrainWidth <= 18;
  if (opt === "mais de 18m") return p.terrainWidth > 18;
  return true;
}

function matchesBedrooms(p: Project, opt: string) {
  if (opt === "Qualquer") return true;
  if (opt === "5+ quartos") return p.quartos >= 5;
  return p.quartos === parseInt(opt);
}

function matchesFloors(p: Project, opt: string) {
  if (opt === "Qualquer") return true;
  if (opt === "Térrea (1 pav.)") return p.pavimentos === 1;
  if (opt === "Sobrado (2 pav.)") return p.pavimentos === 2;
  if (opt === "3+ pavimentos") return p.pavimentos >= 3;
  return true;
}

function matchesStatus(p: Project, opt: string) {
  if (opt === "Qualquer") return true;
  return p.status === opt;
}

/* ─── Lightbox Modal ─── */
function Lightbox({ project, index, onChange, onClose }: {
  project: Project;
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();
  const total = project.images.length;
  const goTo = (target: number) => {
    if (target < 0 || target >= total || target === index) return;
    setDirection(target > index ? 1 : -1);
    closeRef.current?.focus({ preventScroll: true });
    onChange(target);
  };
  useEffect(() => {
    const preloads = [index - 1, index + 1].filter((i) => i >= 0 && i < total).map((i) => {
      const image = new Image();
      image.src = project.images[i];
      image.decode().catch(() => {});
      return image;
    });
    return () => { preloads.forEach((image) => { image.src = ""; }); };
  }, [index, project.images, total]);
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previousFocus?.focus();
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex flex-col bg-black/95 text-white p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label="Imagem ampliada"
        onClick={onClose}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onClose();
          }
          if (total > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            event.preventDefault();
            event.stopPropagation();
            goTo(index + (event.key === "ArrowLeft" ? -1 : 1));
          }
          if (event.key === "Tab") {
            const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }
        }}
      >
        <header className="flex shrink-0 items-start justify-between gap-4 pb-4" onClick={(e) => e.stopPropagation()}>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold sm:text-2xl">{project.title}</h2>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/75 sm:text-sm">
              {project.location && <span>{project.location}</span>}
              {project.area > 0 && <span>{project.area} m²</span>}
              <span>{project.status}</span>
            </div>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar imagem ampliada" className="shrink-0 cursor-pointer rounded-full bg-white/10 p-3 hover:bg-primary focus-visible:outline-2 focus-visible:outline-white">
            <X size={24} />
          </button>
        </header>
        <div className="relative min-h-0 flex-1 overflow-hidden" onClick={(event) => event.stopPropagation()}>
        <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={{ enter: (dir: number) => ({ x: reducedMotion ? 0 : `${dir * 100}%` }), center: { x: 0 }, exit: (dir: number) => ({ x: reducedMotion ? 0 : `${dir * -100}%` }) }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          drag={total > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          dragMomentum={false}
          onDragEnd={(_event, info) => {
            if (info.offset.x < -50 || info.velocity.x < -500) goTo(index + 1);
            else if (info.offset.x > 50 || info.velocity.x > 500) goTo(index - 1);
          }}
          className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
          style={{ touchAction: "pan-y", willChange: "transform" }}
        >
          <img src={optimizeProjectImage(project.images[index], { width: 2000, quality: 85 })} alt={`${project.title} – foto ${index + 1}`} draggable={false} decoding="async" className="pointer-events-none h-full w-full max-w-[1600px] select-none object-contain rounded-xl" />
        </motion.div>
        </AnimatePresence>
        {index > 0 && <button type="button" aria-label="Imagem anterior em tela cheia" onClick={() => goTo(index - 1)} className="absolute left-0 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-white/30 bg-black/70 p-3 hover:bg-primary focus-visible:outline-2 focus-visible:outline-white sm:left-4"><ChevronLeft size={24} /></button>}
        {index < total - 1 && <button type="button" aria-label="Próxima imagem em tela cheia" onClick={() => goTo(index + 1)} className="absolute right-0 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-white/30 bg-black/70 p-3 hover:bg-primary focus-visible:outline-2 focus-visible:outline-white sm:right-4"><ChevronRight size={24} /></button>}
        </div>
        <footer className="shrink-0 pt-4 text-center text-sm text-white/80" aria-live="polite" aria-atomic="true" onClick={(e) => e.stopPropagation()}>
          Foto {index + 1} de {total}
        </footer>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Project Modal (Luxury Blueprint View) ─── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const settings = useSiteSettings();
  const waText = encodeURIComponent(
    `Olá! Tenho interesse no projeto "${project.title}"${project.area > 0 ? ` (${project.area}m²)` : ""}. Gostaria de agendar uma reunião com a equipe de engenharia para obter mais detalhes e orçamento.`
  );
  const waUrl = `${whatsappHref(settings)}?text=${waText}`;
  const [currentImg, setCurrentImg] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = project.images.length;

  useEffect(() => {
    const scrollY = window.scrollY;
    const body = document.body;
    const root = document.documentElement;
    const previous = { overflow: body.style.overflow, position: body.style.position, top: body.style.top, width: body.style.width, paddingRight: body.style.paddingRight, rootOverflow: root.style.overflow, scrollBehavior: root.style.scrollBehavior };
    const scrollbar = window.innerWidth - root.clientWidth;
    if (scrollbar > 0) body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight) + scrollbar}px`;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    return () => {
      body.style.overflow = previous.overflow;
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      body.style.paddingRight = previous.paddingRight;
      root.style.overflow = previous.rootOverflow;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollY);
      root.style.scrollBehavior = previous.scrollBehavior;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !lightbox) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, lightbox]);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((i) => Math.max(0, i - 1));
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((i) => Math.min(total - 1, i + 1));
  };

  const statusBadge = {
    "Concluído": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    "Em Obras": "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
    "Pronto para Construir": "bg-primary/15 text-primary border-primary/30",
  }[project.status];

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-secondary/90 overflow-y-auto overscroll-contain"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-modal-title-${project.id}`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="bg-white dark:bg-card border border-border/80 rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl relative my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gallery Top */}
            <div className="relative h-80 sm:h-96 overflow-hidden bg-secondary [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]">
              <img
                src={optimizeProjectImage(project.images[currentImg], { width: 1600, quality: 82 })}
                alt={`${project.title} – foto ${currentImg + 1}`}
                width={1600}
                height={960}
                fetchPriority="high"
                decoding="async"
                onClick={() => setLightbox(true)}
                className="absolute inset-0 h-full w-full cursor-zoom-in object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent pointer-events-none z-20" />

              {/* Fullscreen button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox(true);
                }}
                aria-label="Visualizar imagem em tela cheia"
                className="absolute top-5 left-5 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
                title="Visualizar em tela cheia"
              >
                <Expand size={16} />
              </button>

              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes do projeto"
                className="absolute top-5 right-5 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
              >
                <X size={18} />
              </button>

              {/* Nav Arrows */}
              {total > 1 && (
                <>
                  {currentImg > 0 && <button
                    type="button"
                    onClick={prev}
                    aria-label="Ver imagem anterior"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
                  >
                    <ChevronLeft size={20} />
                  </button>}
                  {currentImg < total - 1 && <button
                    type="button"
                    onClick={next}
                    aria-label="Ver próxima imagem"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
                  >
                    <ChevronRight size={20} />
                  </button>}
                </>
              )}

              {/* Bottom Tags */}
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between z-30">
                <div className="flex flex-wrap gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-md ${statusBadge}`}>
                    {project.status}
                  </span>
                  <span className="bg-secondary/90 text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                    {project.style}
                  </span>
                </div>
                {total > 1 && (
                  <span className="text-white text-xs bg-secondary/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    {currentImg + 1} / {total}
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {total > 1 && (
              <div className="flex gap-2.5 px-6 py-3 bg-muted/40 border-b border-border/60 overflow-x-auto">
                {project.images.map((img, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setCurrentImg(i)}
                    aria-label={`Ver imagem ${i + 1}`}
                    aria-current={i === currentImg ? "true" : undefined}
                    className={`shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      i === currentImg ? "border-primary scale-105" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={optimizeProjectImage(img, { width: 240, quality: 65 })}
                      alt=""
                      width={240}
                      height={160}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Body Info */}
            <div className="p-8 sm:p-10 space-y-8">
              <div>
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
                  <MapPin size={15} />
                  <span>{project.location}</span>
                </div>
                <h2 id={`project-modal-title-${project.id}`} className="text-3xl sm:text-4xl font-display font-bold text-secondary dark:text-foreground">
                  {project.title}
                </h2>
              </div>

              {/* 4 Architectural Metric Boxes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-muted/30 border border-border/60 rounded-2xl">
                <div className="text-center p-3 bg-white dark:bg-card rounded-xl border border-border/40 shadow-2xs">
                  <Maximize2 size={22} className="text-primary mx-auto mb-1.5" />
                  <p className="font-display font-bold text-xl text-secondary dark:text-foreground">{project.area > 0 ? `${project.area} m²` : "—"}</p>
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Área Construída</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-card rounded-xl border border-border/40 shadow-2xs">
                  <Ruler size={22} className="text-primary mx-auto mb-1.5" />
                  <p className="font-display font-bold text-xl text-secondary dark:text-foreground">{project.terrainWidth > 0 ? `${project.terrainWidth}m` : "—"}</p>
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Frente Mínima</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-card rounded-xl border border-border/40 shadow-2xs">
                  <BedDouble size={22} className="text-primary mx-auto mb-1.5" />
                  <p className="font-display font-bold text-xl text-secondary dark:text-foreground">
                    {project.quartos > 0 ? `${project.quartos} (${project.suites} st)` : "Instalações"}
                  </p>
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Dormitórios</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-card rounded-xl border border-border/40 shadow-2xs">
                  <Layers size={22} className="text-primary mx-auto mb-1.5" />
                  <p className="font-display font-bold text-xl text-secondary dark:text-foreground">{project.pavimentos > 0 ? project.pavimentos : "—"}</p>
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">
                    {project.pavimentos === 1 ? "Pavimento" : "Pavimentos"}
                  </p>
                </div>
              </div>

              {/* Narrative */}
              <div>
                <h4 className="text-base font-bold uppercase tracking-wider text-secondary dark:text-foreground mb-3 font-display">
                  Conceito do Projeto
                </h4>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed font-light">
                  {project.description}
                </p>
              </div>

              {/* Features Checklist */}
              <div>
                <h4 className="text-base font-bold uppercase tracking-wider text-secondary dark:text-foreground mb-4 font-display">
                  Diferenciais & Especificações Técnicas
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-foreground/80 font-medium p-3 bg-muted/20 rounded-xl border border-border/40">
                      <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Action Buttons */}
              <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row gap-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-3 bg-primary text-white font-bold py-4 px-6 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all text-base shadow-md cursor-pointer"
                >
                  <MessageCircle size={20} />
                  <span>Solicitar Orçamento no WhatsApp</span>
                </a>

                <a
                  href={phoneHref(settings)}
                  className="flex-1 inline-flex items-center justify-center gap-3 bg-secondary text-white font-bold py-4 px-6 rounded-full hover:bg-secondary/90 hover:shadow-lg transition-all text-base cursor-pointer"
                >
                  <Phone size={18} />
                  <span>Ligar para {formatPhone(settings.whatsapp)}</span>
                </a>
              </div>

            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {lightbox && (
        <Lightbox
          project={project}
          index={currentImg}
          onChange={setCurrentImg}
          onClose={() => setLightbox(false)}
        />
      )}
    </>
  );
}

const ITEMS_PER_PAGE = 6;

/* ─── Main Page ─── */
export function ProjetosPage({
  projects = [],
  initialSearch = "",
}: {
  projects?: Project[];
  initialSearch?: string;
}) {
  const settings = useSiteSettings();
  const [category, setCategory] = useState("Todos");
  const [terrain, setTerrain] = useState("Qualquer");
  const [bedrooms, setBedrooms] = useState("Qualquer");
  const [floors, setFloors] = useState("Qualquer");
  const [status, setStatus] = useState("Qualquer");
  const [search, setSearch] = useState(initialSearch);
  const [selected, setSelected] = useState<Project | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const categories = [
    "Todos",
    ...Array.from(new Set(projects.flatMap((project) => project.category))),
  ];

  const filtered = projects.filter((p) => {
    const catMatch = category === "Todos" || p.category.includes(category);
    const searchMatch =
      search.trim() === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.style.toLowerCase().includes(search.toLowerCase()) ||
      p.category.some((c) => c.toLowerCase().includes(search.toLowerCase()));

    return (
      catMatch &&
      searchMatch &&
      matchesTerrain(p, terrain) &&
      matchesBedrooms(p, bedrooms) &&
      matchesFloors(p, floors) &&
      matchesStatus(p, status)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const firstVisiblePage = Math.min(
    Math.max(1, page - Math.floor(MAX_VISIBLE_PAGES / 2)),
    Math.max(1, totalPages - MAX_VISIBLE_PAGES + 1),
  );
  const visiblePages = Array.from(
    { length: Math.min(totalPages, MAX_VISIBLE_PAGES) },
    (_, index) => firstVisiblePage + index,
  );
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const resetFilters = () => {
    setTerrain("Qualquer");
    setBedrooms("Qualquer");
    setFloors("Qualquer");
    setStatus("Qualquer");
    setSearch("");
    setPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setPage(1);
  };
  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  const activeFilterCount =
    [terrain, bedrooms, floors, status].filter((v) => v !== "Qualquer").length + (search.trim() ? 1 : 0);

  return (
    <>
      <PageHeader
        title="Catálogo de Projetos & Obras"
        subtitle="Explore nossos projetos arquitetônicos, modelos residenciais e edificações de alto padrão com detalhamento técnico completo."
        breadcrumbs={[{ label: "Projetos" }]}
        bgClass="bg-secondary"
      />

      {/* ── Filter Bar ── */}
      <section className="sticky top-[64px] z-40 bg-white/95 dark:bg-card/95 backdrop-blur-md border-b border-border/80 shadow-sm py-4">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
            
            {/* Category tabs (Wrapping cleanly so no option is ever hidden) */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  aria-pressed={category === cat}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    category === cat
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search & Toggle Filters Button */}
            <div className="flex items-center gap-3 shrink-0 justify-between sm:justify-end">
              <div className="relative flex-1 sm:w-64">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <label htmlFor="project-search" className="sr-only">Buscar projetos</label>
                <input
                  id="project-search"
                  type="text"
                  placeholder="Buscar por nome, bairro..."
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-muted/50 border border-border/70 rounded-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
                aria-controls="project-filters"
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer shrink-0 ${
                  showFilters || activeFilterCount > 0
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <SlidersHorizontal size={15} />
                <span>Filtros</span>
                {activeFilterCount > 0 && (
                  <span className="bg-primary text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
                <ChevronDown size={14} className={`transition-transform duration-300 ${showFilters ? "rotate-180" : ""}`} />
              </button>
            </div>

          </div>

          {/* Expanded Drawer Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                id="project-filters"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-border/50 mt-4 pt-4"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Frente do Lote
                    </label>
                    <select
                      value={terrain}
                      onChange={(e) => {
                        setTerrain(e.target.value);
                        setPage(1);
                      }}
                      className="w-full bg-muted/50 border border-border rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer"
                    >
                      {TERRAIN_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Quartos
                    </label>
                    <select
                      value={bedrooms}
                      onChange={(e) => {
                        setBedrooms(e.target.value);
                        setPage(1);
                      }}
                      className="w-full bg-muted/50 border border-border rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer"
                    >
                      {BEDROOM_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Pavimentos
                    </label>
                    <select
                      value={floors}
                      onChange={(e) => {
                        setFloors(e.target.value);
                        setPage(1);
                      }}
                      className="w-full bg-muted/50 border border-border rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer"
                    >
                      {FLOOR_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Status da Obra
                    </label>
                    <select
                      value={status}
                      onChange={(e) => {
                        setStatus(e.target.value);
                        setPage(1);
                      }}
                      className="w-full bg-muted/50 border border-border rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer"
                    >
                      {STATUS_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {activeFilterCount > 0 && (
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Filtros ativos aplicados</span>
                    <button
                      onClick={resetFilters}
                      className="text-xs font-bold text-primary hover:underline cursor-pointer"
                    >
                      Limpar todos os filtros
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* ── Projects Grid Section ── */}
      <section className="py-16 bg-background min-h-[60vh] overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <div className="flex items-center justify-between mb-10 pb-4 border-b border-border/60">
            <p className="text-sm font-medium text-muted-foreground">
              Exibindo <span className="text-foreground font-bold">{filtered.length}</span> projeto
              {filtered.length !== 1 ? "s" : ""}
              {totalPages > 1 && ` • Página ${page} de ${totalPages}`}
            </p>

            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  aria-label="Página anterior"
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-secondary dark:text-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs font-bold px-2">{page} / {totalPages}</span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  aria-label="Próxima página"
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-secondary dark:text-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 bg-muted/20 border border-dashed border-border rounded-3xl p-12">
              <Compass size={48} className="text-primary/40 mx-auto mb-4" />
              <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                {projects.length === 0 ? "Catálogo em atualização" : "Nenhum projeto encontrado"}
              </h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
                {projects.length === 0
                  ? "Novos projetos serão publicados pela equipe conforme o conteúdo oficial for cadastrado no painel administrativo."
                  : "Tente ajustar seus termos de busca ou filtros para visualizar outras opções em nosso catálogo."}
              </p>
              {projects.length === 0 ? (
                <a
                  href={whatsappHref(settings, "Olá! Gostaria de conhecer o catálogo de projetos.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary/90"
                >
                  Fale conosco
                </a>
              ) : (
                <button
                  onClick={resetFilters}
                  className="cursor-pointer rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary/90"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {paginated.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.1 }}
                  className="bg-white dark:bg-card rounded-3xl overflow-hidden border border-border/70 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col justify-between group hover:-translate-y-1.5 border-b-4 border-b-transparent hover:border-b-primary"
                >
                  {/* Top Image Frame */}
                  <div>
                    <div className="relative h-64 w-full overflow-hidden bg-secondary">
                      <button type="button" onClick={() => setSelected(project)} aria-label={`Abrir projeto ${project.title} pela imagem`} className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-4 focus-visible:outline-primary focus-visible:-outline-offset-4" />
                      <img
                        src={optimizeProjectImage(project.images[0], { width: 900, quality: 72 })}
                        alt={`${project.title} — imagem principal`}
                        width={900}
                        height={576}
                        loading="lazy"
                        decoding="async"
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/30 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10 pointer-events-none">
                        {project.tagDestaque ? (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-primary text-white shadow-md">
                            {project.tagDestaque}
                          </span>
                        ) : (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-secondary/80 text-white backdrop-blur-md border border-white/20">
                            {project.category[0]}
                          </span>
                        )}

                        <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-secondary/90 text-white/90 backdrop-blur-md border border-white/20">
                          {project.status}
                        </span>
                      </div>

                      {/* Bottom Title on Image */}
                      <div className="absolute bottom-4 left-5 right-5 z-10">
                        <div className="flex items-center gap-1.5 text-primary text-xs font-semibold mb-1">
                          <MapPin size={13} />
                          <span>{project.location}</span>
                        </div>
                        <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors line-clamp-1">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Technical Specs Bar */}
                    <div className="grid grid-cols-4 gap-2 py-3 px-6 bg-muted/40 border-b border-border/50 text-center">
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Área</p>
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.area > 0 ? `${project.area}m²` : "—"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Lote</p>
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.terrainWidth > 0 ? `${project.terrainWidth}m` : "—"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Quartos</p>
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.quartos || "–"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Pav.</p>
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.pavimentos > 0 ? project.pavimentos : "—"}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="p-6">
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-3 mb-4">
                        {project.description}
                      </p>

                      {/* 2 Micro Features */}
                      <div className="space-y-1.5 mb-6">
                        {project.features.slice(0, 2).map((feat, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-foreground/75">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                            <span className="line-clamp-1">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Button */}
                  <div className="px-6 pb-6 pt-0">
                    <button
                      type="button"
                      aria-label={`Abrir detalhes de ${project.title}`}
                      onClick={() => setSelected(project)}
                      className="w-full inline-flex items-center justify-between gap-3 bg-secondary text-white font-semibold pl-6 pr-2 py-2 rounded-full hover:bg-primary transition-all group/btn cursor-pointer shadow-sm text-xs sm:text-sm"
                    >
                      <span>Explorar Detalhes & Planta</span>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover/btn:translate-x-0.5 transition-transform">
                        <ArrowRight size={14} />
                      </div>
                    </button>
                    <Link
                      href={`/projetos/${project.slug}`}
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      Abrir página pública do projeto
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="mt-14 flex justify-center items-center gap-3">
              <button
                  type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                  aria-label="Página anterior"
                className="px-5 py-2.5 rounded-full border border-border text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                Anterior
              </button>
              {visiblePages.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  aria-label={`Ir para a página ${p}`}
                  aria-current={page === p ? "page" : undefined}
                  className={`w-10 h-10 rounded-full font-bold text-xs transition-all cursor-pointer ${
                    page === p
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "border border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                aria-label="Próxima página"
                className="px-5 py-2.5 rounded-full border border-border text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                Próxima
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ── Blueprint Customized Architecture CTA ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute bottom-8 left-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10 max-w-5xl text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[2px] w-10 bg-primary" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Projetos Sob Medida</span>
            <div className="h-[2px] w-10 bg-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Não encontrou a planta ideal para o seu terreno<span className="text-primary">?</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-light">
            Nosso departamento de engenharia e arquitetura desenvolve projetos 100% personalizados a partir da topografia do seu lote, orientação solar e estilo de vida da sua família.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappHref(settings, "Olá! Gostaria de solicitar um projeto arquitetônico personalizado para o meu lote.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
            >
              <span>Solicitar Projeto Personalizado</span>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={18} />
              </div>
            </a>

            <a
              href={whatsappHref(settings, "Olá! Gostaria de conversar sobre um projeto personalizado.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/20 hover:border-primary hover:text-primary px-7 py-3.5 rounded-full font-semibold text-base transition-all cursor-pointer"
            >
              <MessageCircle size={18} />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Active Modal ── */}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
