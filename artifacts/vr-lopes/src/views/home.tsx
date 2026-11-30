"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import engPublicaImg from "@assets/generated_images/eng-publica.webp";
import engResidencialImg from "@assets/generated_images/eng-residencial.webp";
import engCondominiosImg from "@assets/generated_images/eng-condominios.webp";
import engIndustrialImg from "@assets/generated_images/eng-industrial.webp";
import { ArrowRight, Building2, Home, Building, PackageSearch, Mail, MapPin, Target, Eye, Users, Instagram, Scale, Compass, HardHat, CalendarCheck, Leaf, Lightbulb, HeartHandshake } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Hero } from "@/components/hero";
import { ContactForm } from "@/components/contact-form";
import { LocationMap } from "@/components/location-map";
import type { Project } from "@/data/project";
import { CORE_SERVICES } from "@/data/services";
import { optimizeProjectImage } from "@/lib/image-url";
import { useSiteSettings } from "@/components/site-settings-provider";
import { formatPhone, instagramHandle, whatsappHref } from "@/lib/site-settings";

/* ───────── DATA ───────── */
const SERVICE_VISUALS = {
  residencial: { icon: Home, image: engResidencialImg.src },
  condominios: { icon: Building, image: engCondominiosImg.src },
  publica: { icon: Building2, image: engPublicaImg.src },
  materiais: { icon: PackageSearch, image: engIndustrialImg.src },
} as const;

const serviceAreas = CORE_SERVICES.map((service) => ({
  href: service.path,
  icon: SERVICE_VISUALS[service.id].icon,
  title: service.shortTitle,
  desc: service.shortDescription,
  image: SERVICE_VISUALS[service.id].image,
}));

type Client = {
  name: string;
  shortName: string;
  logoSrc: string;
  logoClass?: string;
};

const clients: Client[] = [
  { name: "Hospital Militar de Área de Manaus", shortName: "HMAM", logoSrc: "/client-logos/hmam.webp" },
  { name: "CRO 12ª Região", shortName: "CRO/12", logoSrc: "/client-logos/cro12.webp", logoClass: "scale-110" },
  { name: "12º Btl. de Suprimentos", shortName: "12º B SUP", logoSrc: "/client-logos/12-batalhao-suprimentos.webp" },
  { name: "Comando de Apoio da Aeronáutica", shortName: "COMGAP", logoSrc: "/client-logos/comando-aeronautica.webp" },
  { name: "BCom Sel", shortName: "1º BCOM SL", logoSrc: "/client-logos/bcom-sel.webp", logoClass: "scale-[1.35]" },
  { name: "GAAAE", shortName: "12º GAAAE SL", logoSrc: "/client-logos/gaaae.webp", logoClass: "scale-[1.15]" },
  { name: "Pref. Municipal de Amaturá, AM", shortName: "Amaturá", logoSrc: "/client-logos/prefeitura-amatura.webp" },
  { name: "Esgotec", shortName: "Esgotec", logoSrc: "/client-logos/esgotec.webp" },
  { name: "Paiva Construções", shortName: "Paiva", logoSrc: "/client-logos/paiva-construcoes.webp", logoClass: "rounded-full object-cover" },
  { name: "Cond. Paradise River", shortName: "Paradise River", logoSrc: "/client-logos/paradise-river.webp", logoClass: "rounded-md object-cover" },
  { name: "Cond. Marina Rio Belo", shortName: "Marina Rio Belo", logoSrc: "/client-logos/marina-rio-belo.webp", logoClass: "scale-[1.45]" },
];

function ClientMark({ client, decorative }: { client: Client; decorative: boolean }) {
  return (
    <li aria-hidden={decorative || undefined} title={client.name} className="flex w-48 shrink-0 flex-col items-center gap-4 px-3 text-center sm:w-60">
      <div className="h-28 w-28 overflow-hidden sm:h-36 sm:w-36">
        <img src={client.logoSrc} alt="" loading="eager" decoding="async" width={144} height={144} className={`h-full w-full object-contain ${client.logoClass ?? ""}`} />
      </div>
      <span className="whitespace-nowrap text-base font-bold text-secondary sm:text-lg">{client.shortName}</span>
    </li>
  );
}

function ContactSection() {
  const settings = useSiteSettings();
  return (
    <section id="contato" className="py-24 bg-muted/30 border-t border-border/40">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-display font-bold leading-tight">
            <span className="text-secondary block">Solicite um orçamento</span>
            <span className="text-primary block mt-1">para a sua obra</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">

          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl border border-border bg-card p-5 sm:p-8"
          >
            <ContactForm />
          </motion.div>

          {/* Right: Dark Navy Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8 rounded-2xl bg-secondary p-6 sm:p-10 text-white"
          >
            <ul className="divide-y divide-white/15">
              {[
                { icon: FaWhatsapp, label: "WhatsApp", value: formatPhone(settings.whatsapp), href: whatsappHref(settings) },
                ...(settings.email
                  ? [{ icon: Mail, label: "E-mail", value: settings.email, href: `mailto:${settings.email}` }]
                  : []),
                { icon: Instagram, label: "Instagram", value: instagramHandle(settings.instagramUrl), href: settings.instagramUrl },
                { icon: MapPin, label: "Endereço", value: "Rua Itaqueraima, 638, Qd. D-32, Lt. 16, Novo Aleixo, Manaus – AM, CEP 69098-204", href: "https://maps.google.com/?q=Rua+Itaqueraima+638+Novo+Aleixo+Manaus+AM+69098-204" },
                { icon: CalendarCheck, label: "Horário de atendimento", value: "Segunda a sexta, 08:00 às 18:00" },
              ].map((item) => {
                const content = (
                  <>
                    <item.icon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                    <span className="min-w-0">
                      <span className="block text-sm text-white/70">{item.label}</span>
                      <span className="mt-1 block break-words text-base font-semibold leading-relaxed">{item.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex gap-4 py-5 transition-colors hover:text-primary"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex gap-4 py-5">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <a
              href={whatsappHref(settings)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg border-2 border-white/30 px-6 py-4 font-bold transition-colors hover:border-white hover:bg-white hover:text-secondary"
            >
              <FaWhatsapp size={22} aria-hidden="true" />
              Chamar no WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Mapa interativo integrado com link alternativo */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-xl border border-border/70 relative bg-card">
          <div className="p-4 sm:p-5 bg-secondary text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base">Sede em Manaus</p>
                <p className="text-white/70 text-xs sm:text-sm">Rua Itaqueraima, 638, Qd. D-32, Lt. 16, Novo Aleixo, Manaus / AM, CEP 69098-204</p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Rua+Itaqueraima+638+Novo+Aleixo+Manaus+AM+69098-204"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-xs font-bold px-4 py-2 rounded-full transition-all hover:scale-105 shrink-0 shadow-sm"
            >
              <span>Abrir no Google Maps</span>
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="relative h-80 w-full bg-muted sm:h-96">
            <LocationMap />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── MAIN COMPONENT ───────── */
export function HomePage({
  projects = [],
  heroImages = [],
}: {
  projects?: Project[];
  heroImages?: string[];
}) {
  return (
    <>
      <Hero projectImages={heroImages} />

      {/* ── Clientes e parceiros ── */}
      <section className="overflow-hidden border-b border-border/40 bg-card py-16">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-display font-bold text-foreground md:text-4xl">Clientes e parceiros</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Órgãos militares, prefeituras, condomínios e empresas atendidos no Amazonas.
            </p>
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-card to-transparent sm:w-40" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-card to-transparent sm:w-40" />

          {/* Lista duplicada para o loop sem emenda; sem gap, para -50% fechar exato */}
          <ul className="flex w-max animate-marquee py-3">
            {[...clients, ...clients].map((client, index) => (
              <ClientMark key={`${client.name}-${index}`} client={client} decorative={index >= clients.length} />
            ))}
          </ul>
        </div>

        <div className="container mx-auto px-6 text-center">
          <Link
            href="/clientes"
            className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-secondary/15 px-6 py-3 font-semibold text-secondary transition-all hover:border-primary hover:text-primary"
          >
            Conhecer clientes
            <ArrowRight size={16} className="text-primary" />
          </Link>
        </div>
      </section>

      {/* ── Sobre Teaser ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Coluna esquerda: texto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6 leading-tight flex flex-col">
                <span className="text-primary">Do planejamento</span>
                <span className="text-secondary">à entrega da obra.</span>
              </h2>
              <p className="text-muted-foreground text-xl mb-6 leading-relaxed">
                Atuamos nos setores público e privado em Manaus e no Amazonas, reunindo engenharia, execução de obras, reformas e manutenção predial.
              </p>
              <Link href="/sobre" className="inline-flex items-center gap-2 text-primary font-semibold border-2 border-primary px-5 py-2.5 rounded-full transition-colors hover:bg-primary hover:text-white">
                Sobre a empresa <ArrowRight size={18} />
              </Link>
            </motion.div>

            {/* Coluna direita: cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-5"
            >
              {[
                {
                  icon: Target,
                  title: "Missão",
                  text: "Conduzir projetos e obras com precisão técnica, organização e responsabilidade para entregar estruturas duráveis."
                },
                {
                  icon: Eye,
                  title: "Visão",
                  text: "Ser referência em engenharia no Amazonas e na Região Norte pela consistência executiva e confiança nas entregas."
                },
                {
                  icon: Users,
                  title: "Propósito",
                  text: "Construir edificações e infraestruturas seguras que atendam às necessidades de clientes e comunidades."
                },
              ].map((item) => (
                <div key={item.title} className="bg-card border border-border rounded-2xl p-6 sm:p-7">
                  <h3 className="flex items-center gap-3 font-display font-bold text-secondary dark:text-foreground text-xl sm:text-2xl mb-2">
                    <item.icon size={24} strokeWidth={2} className="shrink-0 text-primary" aria-hidden="true" />
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Áreas de Atuação ── */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Áreas de atuação</h2>
            <p className="text-muted-foreground text-lg">Frentes especializadas para obras novas, reformas prediais, setor público e suprimentos.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {serviceAreas.map((area, i) => (
              <motion.div
                key={area.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="h-full"
              >
                <Link
                  href={area.href}
                  className="group flex flex-col h-full bg-white dark:bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/60 hover:-translate-y-1.5 border-b-4 border-b-transparent hover:border-b-primary"
                >
                  {/* Top Image with dark navy gradient overlay */}
                  <div className="relative h-48 w-full overflow-hidden bg-secondary">
                    {area.image ? (
                      <img
                        src={area.image}
                        alt={area.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary flex items-center justify-center">
                        <area.icon size={56} className="text-white/20" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                  </div>

                  {/* Overlapping Floating Circle Icon Badge in Navy Blue */}
                  <div className="relative -mt-7 ml-6 z-10">
                    <div className="w-14 h-14 rounded-full bg-secondary border-4 border-white dark:border-card flex items-center justify-center text-white shadow-md group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                      <area.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 pt-3 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="font-display font-bold text-secondary dark:text-foreground text-xl mb-2.5 leading-snug group-hover:text-primary transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {area.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                      <span className="text-sm font-semibold text-muted-foreground group-hover:text-primary inline-flex items-center gap-2 transition-all group-hover:gap-3">
                        Saiba mais <ArrowRight size={16} className="text-primary" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Bottom Button "Ver Todas as Áreas" */}
          <div className="mt-14 flex justify-center">
            <Link
              href="/atuacao"
              className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 transition-all group cursor-pointer"
            >
              <span>Ver todas as áreas</span>
              <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={16} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Catálogo ── */}
      <section className="bg-background py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl font-display font-bold text-secondary md:text-5xl">Obras e projetos</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Projetos residenciais e edificações executadas ou prontas para construir.
              </p>
            </div>
            <Link
              href="/projetos"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              Ver catálogo
              <ArrowRight size={17} />
            </Link>
          </div>

          {projects.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((project) => (
                <Link
                  key={project.id}
                  href={`/projetos/${project.slug}`}
                  className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden bg-secondary">
                    <img
                      src={optimizeProjectImage(project.images[0], { width: 900, quality: 72 })}
                      alt={`${project.title}, imagem principal`}
                      width={900}
                      height={560}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-secondary/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {project.status}
                    </span>
                  </div>
                  <div className="p-5 text-left">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{project.category.join(" · ")}</p>
                    <h3 className="mt-2 text-xl font-display font-bold text-secondary transition-colors group-hover:text-primary">{project.title}</h3>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin size={14} />
                      {project.location}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-dashed border-border bg-muted/20 p-10 text-center text-muted-foreground">
              Nenhum projeto publicado no momento. Consulte nossas frentes de atuação ou fale com a equipe.
            </div>
          )}
        </div>
      </section>

      {/* ── Valores ── */}
      <section className="bg-secondary py-24 text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: Heading & Description */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                Princípios de execução
              </h2>

              <p className="text-white/75 text-lg mb-8 leading-relaxed">
                Conduzimos cada contrato com controle técnico, cumprimento de cronograma e responsabilidade com segurança, meio ambiente e pessoas.
              </p>

              <Link
                href="/sobre"
                className="inline-flex items-center gap-3 rounded-lg bg-primary px-8 py-4 font-bold text-white transition-colors hover:bg-primary/90"
              >
                Conheça nossa essência
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            {/* Coluna direita: valores */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Scale,
                  title: "Ética e transparência",
                  desc: "Clareza nas relações e confiança em cada decisão.",
                },
                {
                  icon: Compass,
                  title: "Excelência técnica",
                  desc: "Precisão na execução e controle em cada etapa.",
                },
                {
                  icon: HardHat,
                  title: "Segurança em primeiro lugar",
                  desc: "Prevenção contínua e normas rígidas em canteiro.",
                },
                {
                  icon: CalendarCheck,
                  title: "Cumprimento de prazos",
                  desc: "Compromisso com cronogramas e entregas acordadas.",
                },
                {
                  icon: Leaf,
                  title: "Respeito ao meio ambiente",
                  desc: "Obras planejadas com gestão de resíduos e conformidade.",
                },
                {
                  icon: Users,
                  title: "Valorização das pessoas",
                  desc: "Respeito, capacitação e reconhecimento da equipe local.",
                },
                {
                  icon: Lightbulb,
                  title: "Inovação contínua",
                  desc: "Compatibilização de projetos e métodos atuais.",
                },
                {
                  icon: HeartHandshake,
                  title: "Responsabilidade social",
                  desc: "Impacto positivo e duradouro onde atuamos.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-white/15 bg-white/[0.04] p-6">
                  <h3 className="flex items-start gap-3 font-display text-base md:text-lg font-bold leading-snug text-white">
                    <item.icon size={22} strokeWidth={2} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Contato ── */}
      <ContactSection />
    </>
  );
}
