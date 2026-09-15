"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Sparkles,
  ArrowRight,
  Compass,
  MapPin,
  Car,
  Building2,
  Home,
  ShieldCheck
} from "lucide-react";
import engResidencialImg from "@assets/generated_images/eng-residencial.jpg";
import engCondominiosImg from "@assets/generated_images/eng-condominios.jpg";
import engPublicaImg from "@assets/generated_images/eng-publica.jpg";
import engIndustrialImg from "@assets/generated_images/eng-industrial.png";
import heroImg from "@assets/generated_images/hero.jpg";
import type { Project } from "@/data/project";

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "Residência Nobre – Ponta Negra",
    slug: "residencia-nobre-ponta-negra",
    category: ["Mais Vendidos", "Residencial de Luxo"],
    style: "Contemporâneo Tropical",
    location: "Ponta Negra, Manaus - AM",
    terrainWidth: 15,
    terrainArea: 450,
    quartos: 4,
    suites: 4,
    garagem: 3,
    pavimentos: 2,
    area: 320,
    tagDestaque: "Mais Vendido",
    description: "Residência de altíssimo padrão com acabamentos nobres, piscina de borda infinita e área gourmet integrada. Projeto moderno com pé-direito duplo, grandes panos de vidro e eficiência bioclimática adaptada ao clima amazônico.",
    features: [
      "Piscina com borda infinita e prainha molhada",
      "Espaço gourmet integrado com churrasqueira",
      "Garagem coberta para 3 veículos",
      "Suíte master com closet walk-in e cuba dupla",
      "Esquadrias pretas em alumínio linha Gold",
      "Preparação completa para automação e energia solar",
      "Paisagismo tropical com irrigação automatizada"
    ],
    images: [engResidencialImg.src, engCondominiosImg.src, heroImg.src],
    status: "Concluído"
  },
  {
    id: 2,
    title: "Mansão Contemporânea – Tarumã",
    slug: "mansao-contemporanea-taruma",
    category: ["Mais Vendidos", "Alto Padrão", "Residencial de Luxo"],
    style: "Arquitetura Monumental",
    location: "Tarumã, Manaus - AM",
    terrainWidth: 20,
    terrainArea: 900,
    quartos: 5,
    suites: 5,
    garagem: 4,
    pavimentos: 3,
    area: 680,
    tagDestaque: "Exclusivo",
    description: "Mansão exclusiva distribuída em 3 pavimentos com vista panorâmica para a natureza. Conta com elevador privativo, adega climatizada, cinema privativo e área de lazer com sauna integrada à piscina.",
    features: [
      "Piscina com raia de 15 metros e sauna integrada",
      "Elevador social panorâmico para 3 andares",
      "Home Cinema privativo com acústica tratada",
      "Adega climatizada para 300 rótulos",
      "Rooftop gourmet com vista panorâmica",
      "5 suítes plenas com sacadas privativas",
      "Garagem subterrânea para 4 carros"
    ],
    images: [heroImg.src, engResidencialImg.src, engCondominiosImg.src],
    status: "Em Obras"
  },
  {
    id: 3,
    title: "Casa Térrea Minimalista – Adrianópolis",
    slug: "casa-terrea-minimalista-adrianopolis",
    category: ["Casas Contemporâneas", "Residencial de Luxo"],
    style: "Minimalista em Concreto & Vidro",
    location: "Adrianópolis, Manaus - AM",
    terrainWidth: 12,
    terrainArea: 300,
    quartos: 3,
    suites: 3,
    garagem: 2,
    pavimentos: 1,
    area: 185,
    tagDestaque: "Casa Térrea",
    description: "Conforto absoluto em pavimento único. Ampla integração entre sala de estar, jantar e varanda gourmet. Pé-direito duplo na área social com fachada imponente em concreto aparente e brises de madeira.",
    features: [
      "Pé-direito de 4,5m na sala de estar",
      "3 suítes aconchegantes com vista para o jardim",
      "Varanda gourmet com bancada em granito escovado",
      "Garagem coberta para 2 veículos",
      "Planta 100% acessível sem desníveis",
      "Iluminação linear em LED embutida",
      "Banheiros com claraboia e ventilação zenital"
    ],
    images: [engCondominiosImg.src, heroImg.src],
    status: "Concluído"
  },
  {
    id: 4,
    title: "Sobrado Família – Aleixo",
    slug: "sobrado-familia-aleixo",
    category: ["Mais Vendidos", "Sobrados Urbanos"],
    style: "Contemporâneo Urbano",
    location: "Aleixo, Manaus - AM",
    terrainWidth: 10,
    terrainArea: 250,
    quartos: 3,
    suites: 2,
    garagem: 2,
    pavimentos: 2,
    area: 210,
    tagDestaque: "Mais Procurado",
    description: "Sobrado funcional com excelente aproveitamento de lote urbano. Térreo com conceito aberto integrando cozinha americana e quintal com churrasqueira. Pavimento superior reservado para as suítes da família.",
    features: [
      "Conceito aberto integrado com a varanda",
      "2 suítes com sacada + 1 dormitório reversível",
      "Cozinha americana com ilha central",
      "Quintal privativo com espaço para ofurô",
      "Garagem coberta para 2 carros",
      "Lavanderia e despensa reservadas",
      "Porcelanato polido 90x90 na área social"
    ],
    images: [engResidencialImg.src, engCondominiosImg.src],
    status: "Pronto para Construir"
  },
  {
    id: 5,
    title: "Vila Privativa com Lazer – Planalto",
    slug: "vila-privativa-com-lazer-planalto",
    category: ["Alto Padrão", "Residencial de Luxo"],
    style: "Resort Residencial",
    location: "Planalto, Manaus - AM",
    terrainWidth: 18,
    terrainArea: 720,
    quartos: 4,
    suites: 4,
    garagem: 4,
    pavimentos: 2,
    area: 480,
    tagDestaque: "Alto Padrão",
    description: "Residência com atmosfera de refúgio particular em lote generoso de 720m². Blocos interligados por passarela de vidro, criando zonas independentes para convivência, descanso e lazer ao ar livre.",
    features: [
      "Piscina em alvenaria com deck de madeira nobre",
      "Espaço gourmet independente da casa principal",
      "4 suítes com closet e vista para a piscina",
      "Jardim zen com espelho d'água",
      "Garagem para 4 carros (2 cobertos)",
      "Sistema de captação e reaproveitamento de água pluvial",
      "Quarto de serviço completo e depósito de ferramentas"
    ],
    images: [engResidencialImg.src, heroImg.src, engPublicaImg.src],
    status: "Concluído"
  },
  {
    id: 6,
    title: "Duplex Executivo – Chapada",
    slug: "duplex-executivo-chapada",
    category: ["Casas Contemporâneas", "Sobrados Urbanos"],
    style: "Executivo Moderno",
    location: "Chapada, Manaus - AM",
    terrainWidth: 12,
    terrainArea: 360,
    quartos: 4,
    suites: 3,
    garagem: 3,
    pavimentos: 2,
    area: 290,
    tagDestaque: "Executivo",
    description: "Duplex planejado para profissionais que buscam elegância e praticidade. Conta com home office no térreo com entrada independente, terraço privativo no pavimento superior e acabamentos em pedra natural.",
    features: [
      "Home office no térreo com acesso para visitantes",
      "Terraço privativo no 2º pavimento",
      "Cozinha gourmet com copa integrada",
      "Piscina compacta com hidromassagem",
      "Garagem para 3 veículos",
      "Fachada com painéis ripados em alumínio amadeirado",
      "Infraestrutura para ar-condicionado VRF em todos os cômodos"
    ],
    images: [heroImg.src, engPublicaImg.src],
    status: "Pronto para Construir"
  },
  {
    id: 7,
    title: "Residência Clássica – Dom Pedro",
    slug: "residencia-classica-dom-pedro",
    category: ["Alto Padrão", "Residencial de Luxo"],
    style: "Neoclássico Contemporâneo",
    location: "Dom Pedro, Manaus - AM",
    terrainWidth: 14,
    terrainArea: 420,
    quartos: 4,
    suites: 4,
    garagem: 3,
    pavimentos: 2,
    area: 340,
    tagDestaque: "Clássico",
    description: "Linhas neoclássicas atemporais com molduras refinadas, pórtico de entrada imponente e pé-direito duplo. Combina a elegância clássica com as mais modernas soluções de engenharia estrutural.",
    features: [
      "Pórtico de entrada imponente com colunas duplas",
      "Piscina com cascata e iluminação subaquática",
      "4 amplas suítes com sacadas",
      "Sala de estar com lareira ecológica e pé-direito de 6m",
      "Acabamentos em mármore importado nos banheiros",
      "Garagem para 3 carros cobertos",
      "Cozinha ampla com despensa e área de louçaria"
    ],
    images: [engPublicaImg.src, engResidencialImg.src],
    status: "Em Obras"
  },
  {
    id: 8,
    title: "Complexo Esportivo & Pavimentação – Amaturá",
    slug: "complexo-esportivo-amatura",
    category: ["Infraestrutura & Governamental"],
    style: "Engenharia Pública",
    location: "Amaturá - AM",
    terrainWidth: 50,
    terrainArea: 2500,
    quartos: 0,
    suites: 0,
    garagem: 20,
    pavimentos: 1,
    area: 2500,
    tagDestaque: "Obra Pública",
    description: "Implantação de complexo poliesportivo com quadra coberta em estrutura metálica, vestiários completos, iluminação em LED e pavimentação asfáltica urbana em CBUQ com mobilização fluvial por balsas.",
    features: [
      "Quadra poliesportiva coberta com piso de alta resistência",
      "Vestiários masculino e feminino com acessibilidade NBR 9050",
      "Pavimentação asfáltica e drenagem de águas pluviais",
      "Arquibancada em concreto armado para 500 pessoas",
      "Logística fluvial de maquinários e agregados por balsas",
      "Controle tecnológico laboratorial de concreto e solo"
    ],
    images: [engPublicaImg.src, heroImg.src],
    status: "Concluído"
  },
  {
    id: 9,
    title: "Edificação e Manutenção Estrutural – HMAM",
    slug: "edificacao-hospital-militar-manaus",
    category: ["Infraestrutura & Governamental"],
    style: "Engenharia Hospitalar & Militar",
    location: "Manaus - AM",
    terrainWidth: 40,
    terrainArea: 1800,
    quartos: 0,
    suites: 0,
    garagem: 15,
    pavimentos: 2,
    area: 1800,
    tagDestaque: "Militar / Federal",
    description: "Contratos contínuos de manutenção predial preventiva e corretiva, reforço estrutural, instalações elétricas estabilizadas e impermeabilização no Hospital Militar de Área de Manaus (Exército Brasileiro).",
    features: [
      "Reforço estrutural em concreto armado e perfis metálicos",
      "Impermeabilização de lajes com manta asfáltica e poliuretano",
      "Instalações elétricas especiais e SPDA certificado",
      "Adequação às normas da ANVISA e vigilância sanitária",
      "Atestados de capacidade técnica averbados no CREA-AM",
      "Equipe certificada em NR-10, NR-18 e NR-35"
    ],
    images: [engPublicaImg.src, engIndustrialImg.src],
    status: "Concluído"
  }
];

const TERRAIN_OPTIONS = ["Qualquer", "até 10m", "10m – 14m", "14m – 18m", "mais de 18m"];
const BEDROOM_OPTIONS = ["Qualquer", "2 quartos", "3 quartos", "4 quartos", "5+ quartos"];
const FLOOR_OPTIONS = ["Qualquer", "Térrea (1 pav.)", "Sobrado (2 pav.)", "3+ pavimentos"];
const STATUS_OPTIONS = ["Qualquer", "Concluído", "Em Obras", "Pronto para Construir"];

function matchesTerrain(p: Project, opt: string) {
  if (opt === "Qualquer") return true;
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
function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 cursor-zoom-out p-4"
        onClick={onClose}
      >
        <motion.img
          src={src}
          alt={alt}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="max-w-[95vw] max-h-[92vh] object-contain rounded-2xl shadow-2xl cursor-default"
          onClick={(e) => e.stopPropagation()}
        />
        <button
          onClick={onClose}
          className="absolute top-6 right-6 bg-white/10 text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer"
        >
          <X size={24} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Project Modal (Luxury Blueprint View) ─── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const waText = encodeURIComponent(
    `Olá! Tenho interesse no projeto "${project.title}" (${project.area}m²). Gostaria de agendar uma reunião com a equipe de engenharia para obter mais detalhes e orçamento.`
  );
  const waUrl = `https://wa.me/5592981141243?text=${waText}`;
  const [currentImg, setCurrentImg] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = project.images.length;

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((i) => (i - 1 + total) % total);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((i) => (i + 1) % total);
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
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-secondary/80 backdrop-blur-md overflow-y-auto"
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
              {project.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${project.title} – foto ${idx + 1}`}
                  onClick={() => setLightbox(true)}
                  className={`absolute inset-0 w-full h-full object-cover cursor-zoom-in transition-opacity duration-500 ${
                    idx === currentImg ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent pointer-events-none z-20" />

              {/* Fullscreen button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox(true);
                }}
                className="absolute top-5 left-5 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
                title="Visualizar em tela cheia"
              >
                <Expand size={16} />
              </button>

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-5 right-5 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
              >
                <X size={18} />
              </button>

              {/* Nav Arrows */}
              {total > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-secondary/80 backdrop-blur-md text-white p-3 rounded-full hover:bg-primary transition-colors cursor-pointer z-30 border border-white/20"
                  >
                    <ChevronRight size={20} />
                  </button>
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
                    key={i}
                    onClick={() => setCurrentImg(i)}
                    className={`shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      i === currentImg ? "border-primary scale-105" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Miniatura ${i + 1}`} className="w-full h-full object-cover" />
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
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-secondary dark:text-foreground">
                  {project.title}
                </h2>
              </div>

              {/* 4 Architectural Metric Boxes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-muted/30 border border-border/60 rounded-2xl">
                <div className="text-center p-3 bg-white dark:bg-card rounded-xl border border-border/40 shadow-2xs">
                  <Maximize2 size={22} className="text-primary mx-auto mb-1.5" />
                  <p className="font-display font-bold text-xl text-secondary dark:text-foreground">{project.area} m²</p>
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">Área Construída</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-card rounded-xl border border-border/40 shadow-2xs">
                  <Ruler size={22} className="text-primary mx-auto mb-1.5" />
                  <p className="font-display font-bold text-xl text-secondary dark:text-foreground">{project.terrainWidth}m</p>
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
                  <p className="font-display font-bold text-xl text-secondary dark:text-foreground">{project.pavimentos}</p>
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
                  href="tel:+5592981141243"
                  className="flex-1 inline-flex items-center justify-center gap-3 bg-secondary text-white font-bold py-4 px-6 rounded-full hover:bg-secondary/90 hover:shadow-lg transition-all text-base cursor-pointer"
                >
                  <Phone size={18} />
                  <span>Ligar para (92) 98114-1243</span>
                </a>
              </div>

            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {lightbox && (
        <Lightbox
          src={project.images[currentImg]}
          alt={`${project.title} – foto ${currentImg + 1}`}
          onClose={() => setLightbox(false)}
        />
      )}
    </>
  );
}

const ITEMS_PER_PAGE = 6;

/* ─── Main Page ─── */
export function ProjetosPage({ projects = PROJECTS_DATA }: { projects?: Project[] }) {
  if (false) return (
    <>
      <PageHeader title="Serviços de engenharia" subtitle="Soluções completas para construir, reformar, manter e acompanhar obras no Amazonas." breadcrumbs={[{ label: "Serviços" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20">
        <div className="container mx-auto max-w-7xl px-6"><div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Como podemos ajudar</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Engenharia, gestão e compromisso em cada etapa.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">A V.R. Lopes reúne serviços de construção, reformas, manutenção e engenharia técnica para clientes públicos e privados.</p></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[["Construção e Engenharia", "Obras públicas e institucionais, residências de alto padrão, projetos e obras comerciais e corporativas."], ["Reformas e Manutenção", "Prédios públicos, residências, condomínios, empresas, fachadas e tratamentos de infiltrações."], ["Serviços Técnicos", "Inspeções, vistorias, laudos, ART, relatórios, patologias construtivas e gerenciamento."], ["Serviços Complementares", "Fornecimento de materiais e logística de transporte relacionados ao serviço contratado."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm"><h3 className="mb-3 text-xl font-display font-bold text-secondary dark:text-foreground">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div><Link href="/contato" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary/90">Solicitar análise técnica <ArrowRight size={17} /></Link></div>
      </section>
    </>
  );
  const [category, setCategory] = useState("Todos");
  const [terrain, setTerrain] = useState("Qualquer");
  const [bedrooms, setBedrooms] = useState("Qualquer");
  const [floors, setFloors] = useState("Qualquer");
  const [status, setStatus] = useState("Qualquer");
  const [search, setSearch] = useState("");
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
                  onClick={() => handleCategoryChange(cat)}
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
                <input
                  type="text"
                  placeholder="Buscar por nome, bairro..."
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-muted/50 border border-border/70 rounded-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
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
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-secondary dark:text-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs font-bold px-2">{page} / {totalPages}</span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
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
                Nenhum projeto encontrado
              </h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
                Tente ajustar seus termos de busca ou filtros para visualizar outras opções em nosso catálogo.
              </p>
              <button
                onClick={resetFilters}
                className="bg-primary text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full hover:bg-primary/90 transition-colors cursor-pointer"
              >
                Limpar Filtros
              </button>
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
                      <img
                        src={project.images[0]}
                        alt={project.title}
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
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.area}m²</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Lote</p>
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.terrainWidth}m</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Quartos</p>
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.quartos || "–"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Pav.</p>
                        <p className="font-display font-bold text-sm text-secondary dark:text-foreground">{project.pavimentos}</p>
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
                      onClick={() => setSelected(project)}
                      className="w-full inline-flex items-center justify-between gap-3 bg-secondary text-white font-semibold pl-6 pr-2 py-2 rounded-full hover:bg-primary transition-all group/btn cursor-pointer shadow-sm text-xs sm:text-sm"
                    >
                      <span>Explorar Detalhes & Planta</span>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover/btn:translate-x-0.5 transition-transform">
                        <ArrowRight size={14} />
                      </div>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="mt-14 flex justify-center items-center gap-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-5 py-2.5 rounded-full border border-border text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                Anterior
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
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
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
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
              href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20projeto%20arquitet%C3%B4nico%20personalizado%20para%20o%20meu%20lote."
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
              href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20sobre%20um%20projeto%20personalizado."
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
