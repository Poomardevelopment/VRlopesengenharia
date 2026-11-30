"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import engPublicaImg from "@assets/generated_images/eng-publica.jpg";
import engResidencialImg from "@assets/generated_images/eng-residencial.jpg";
import engCondominiosImg from "@assets/generated_images/eng-condominios.jpg";
import engIndustrialImg from "@assets/generated_images/eng-industrial.png";
// import p1Img from "@assets/generated_images/team-placeholder-1.jpg";
// import p2Img from "@assets/generated_images/team-placeholder-2.jpg";
// import p3Img from "@assets/generated_images/team-placeholder-3.jpg";
// import p4Img from "@assets/generated_images/team-placeholder-4.jpg";
import { ArrowRight, Building2, Home, Building, PackageSearch, Mail, Phone, MapPin, MessageCircle, Target, Eye, Users, Instagram, Scale, Compass, HardHat, CalendarCheck, Leaf, Lightbulb, HeartHandshake, ShieldCheck } from "lucide-react";
import { Hero } from "@/components/hero";
import { ContactForm } from "@/components/contact-form";
import { LocationMap } from "@/components/location-map";
import type { Project } from "@/data/project";
import { COMPANY_INFO, CORE_SERVICES } from "@/data/services";
import { optimizeProjectImage } from "@/lib/image-url";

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
  title: service.name,
  desc: service.description,
  image: SERVICE_VISUALS[service.id].image,
}));

type Client = {
  name: string;
  shortName: string;
  logoSrc?: string;
};

const clients: Client[] = [
  { name: "Hospital Militar de Área de Manaus", shortName: "HMAM", logoSrc: "/client-logos/hmam.png" },
  { name: "CRO 12ª Região", shortName: "CRO/12", logoSrc: "/client-logos/cro12.png" },
  {
    name: "12º Btl. de Suprimentos",
    shortName: "12º B SUP",
    logoSrc: "/client-logos/12-batalhao-suprimentos.png",
  },
  { name: "Comando de Apoio da Aeronáutica", shortName: "COMGAP", logoSrc: "/client-logos/comando-aeronautica.png" },
  { name: "BCom Sel", shortName: "BCOM SEL", logoSrc: "/client-logos/bcom-sel.png" },
  { name: "GAAAE", shortName: "GAAAE", logoSrc: "/client-logos/gaaae.png" },
  {
    name: "Pref. Municipal de Amaturá – AM",
    shortName: "PMA",
    logoSrc: "/client-logos/prefeitura-amatura.png",
  },
  { name: "Esgotec", shortName: "ESGOTEC", logoSrc: "/client-logos/esgotec.png" },
  { name: "Paiva Construções", shortName: "PAIVA", logoSrc: "/client-logos/paiva-construcoes.png" },
  { name: "Cond. Paradise River", shortName: "PARADISE", logoSrc: "/client-logos/paradise-river.png" },
  { name: "Cond. Marina Rio Belo", shortName: "MARINA", logoSrc: "/client-logos/marina-rio-belo.png" },
];

function ClientMark({ client }: { client: Client }) {
  return (
    <div className="relative flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-primary/15 bg-background px-1.5 text-center">
      <span className="text-[9px] font-bold leading-tight tracking-[0.08em] text-primary">{client.shortName}</span>
      {client.logoSrc && (
        <img
          src={client.logoSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          width={56}
          height={44}
          className="absolute inset-0 h-full w-full bg-white object-contain p-1"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      )}
    </div>
  );
}

function ContactSection() {
  return (
    <section id="contato" className="py-24 bg-muted/30 border-t border-border/40">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-10 bg-primary" />
            <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Fale Conosco</span>
            <div className="h-[2px] w-10 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-display font-bold leading-tight">
            <span className="text-secondary block">Tem um Projeto em Mente?</span>
            <span className="text-primary block mt-1">Vamos Conversar!</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">

          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <ContactForm />
          </motion.div>

          {/* Right: Dark Navy Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 bg-secondary text-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col justify-between space-y-8 relative overflow-hidden"
          >
            {/* Background ambient glow & icon */}
            <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
              <Building2 size={130} />
            </div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-8 relative z-10">

              {/* Address */}
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Endereço</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Rua Itaqueraima, 638, Qd. D-32, Lt. 16<br />
                  Novo Aleixo, Manaus – AM<br />
                  CEP: 69098-204
                </p>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Contato</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  WhatsApp: (92) 98114-1243<br />
                  E-mail: contato@vrlopes.com.br
                </p>
              </div>

              {/* Open Time */}
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Horário de Atendimento</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Segunda a Sexta-feira: 08:00 – 18:00
                </p>
              </div>
            </div>

            {/* Social Media / Stay Connected */}
            <div className="relative z-10 pt-6 border-t border-white/10">
              <h3 className="text-2xl font-display font-bold text-white mb-4">Conecte-se</h3>
              <div className="flex items-center gap-3">
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @vrlopes.engenharia"
                  className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 hover:bg-primary/90 transition-all shadow-sm"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://wa.me/5592981141243"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp (92) 98114-1243"
                  className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 hover:bg-primary/90 transition-all shadow-sm"
                >
                  <MessageCircle size={20} />
                </a>
                <a
                  href="mailto:contato@vrlopes.com.br"
                  aria-label="E-mail contato@vrlopes.com.br"
                  className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 hover:bg-primary/90 transition-all shadow-sm"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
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
                <p className="font-display font-bold text-white text-base">Onde estamos localizados</p>
                <p className="text-white/70 text-xs sm:text-sm">Rua Itaqueraima, 638, Qd. D-32, Lt. 16 – Novo Aleixo, Manaus / AM – CEP: 69098-204</p>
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
      <section className="overflow-hidden border-b border-border/40 bg-background py-16">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Clientes e parceiros</p>
            <h2 className="text-3xl font-display font-bold text-foreground md:text-4xl">Quem já confiou em nosso trabalho.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Empresas, condomínios e instituições públicas atendidos por nós ao longo de sua trajetória.
            </p>
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
          <div className="flex w-max gap-4 animate-marquee py-2 pl-6">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`client-row-one-${client.name}-${index}`}
                role="img"
                aria-label={`Cliente: ${client.name}`}
                className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-border/70 bg-card px-5 py-3 shadow-sm"
              >
                <ClientMark client={client} />
                <span className="text-sm font-semibold text-foreground">{client.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-4 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
          <div className="flex w-max gap-4 animate-marquee-reverse py-2 pl-6">
            {[...clients].reverse().concat([...clients].reverse()).map((client, index) => (
              <div
                key={`client-row-two-${client.name}-${index}`}
                role="img"
                aria-label={`Cliente: ${client.name}`}
                className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-border/70 bg-muted/40 px-5 py-3 shadow-sm"
              >
                <ClientMark client={client} />
                <span className="text-sm font-semibold text-muted-foreground">{client.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6 text-center">
          <Link
            href="/clientes"
            className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-secondary/15 px-6 py-3 font-semibold text-secondary transition-all hover:border-primary hover:text-primary"
          >
            Conheça todos os clientes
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
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-muted-foreground font-bold uppercase tracking-widest text-sm">Nossa Essência</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 leading-tight flex flex-col">
                <span className="text-primary">Mais do que obras,</span>
                <span className="text-secondary">edificamos legados.</span>
              </h2>
              <p className="text-muted-foreground text-xl mb-6 leading-relaxed">
                Nascemos a partir da experiência de profissionais da engenharia e construção civil, com o propósito de oferecer soluções completas para obras, reformas, manutenção e serviços técnicos nos setores público e privado, unindo capacidade técnica, planejamento, qualidade executiva e compromisso com resultados.
              </p>
              <Link href="/sobre" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all bg-transparent border-2 border-primary px-5 py-2.5 rounded-full hover:bg-primary hover:text-white">
                Saiba mais <ArrowRight size={18} />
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
                  text: "Conduzir projetos e obras com precisão técnica, organização e responsabilidade, transformando demandas complexas em entregas sólidas e bem executadas."
                },
                {
                  icon: Eye,
                  title: "Visão",
                  text: "Ser uma referência em engenharia no Amazonas e na Região Norte pela consistência do nosso trabalho, pela confiança que geramos e pela qualidade do que deixamos como legado."
                },
                {
                  icon: Users,
                  title: "Propósito",
                  text: "Criar estruturas que resolvem o presente e continuam fazendo sentido no futuro, com impacto real para clientes, comunidades e território."
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative bg-white dark:bg-card border border-border/80 hover:border-primary/50 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5 sm:gap-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Marca d'água decorativa com o ícone no fundo */}
                  <div className="absolute -right-5 -bottom-5 text-primary/[0.04] dark:text-primary/[0.07] group-hover:text-primary/[0.09] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 pointer-events-none">
                    <item.icon size={130} strokeWidth={1} />
                  </div>

                  {/* Barra lateral de destaque no hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-transparent group-hover:bg-primary transition-colors duration-300" />

                  {/* Badge de Ícone Proporcional e Destacado */}
                  <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300">
                    <item.icon className="w-8 h-8 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} />
                  </div>

                  {/* Conteúdo */}
                  <div className="relative z-10 flex-1">
                    <h3 className="font-display font-bold text-secondary dark:text-foreground text-xl sm:text-2xl group-hover:text-primary transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                      {item.text}
                    </p>
                  </div>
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
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Áreas de Atuação</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Especialidade em cada frente.</h2>
            <p className="text-muted-foreground text-lg">Atendimento especializado para cada segmento.</p>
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
              <span>Ver Todas as Áreas</span>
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
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Catálogo de projetos</p>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl font-display font-bold text-secondary md:text-5xl">Projetos publicados pela equipe.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Obras e projetos reais cadastrados pela equipe no catálogo oficial.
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
                      alt={`${project.title} — imagem principal`}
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
              Nenhum projeto foi publicado no catálogo ainda.
            </div>
          )}
        </div>
      </section>

      {/* ── Valores ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">

        {/* Subtle Architectural Blueprint Grid & Crosshairs */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute bottom-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute top-1/2 left-4 text-white/10 text-xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: Heading & Description */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Nossos Valores</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                Princípios que dão estrutura a cada entrega<span className="text-primary">.</span>
              </h2>

              <p className="text-white/70 text-base md:text-lg mb-10 leading-relaxed font-light">
                Nossa forma de trabalhar é guiada por rigor técnico, responsabilidade e respeito por tudo o que uma obra impacta — prazo, segurança, território e pessoas.
              </p>

              <Link
                href="/sobre"
                className="inline-flex items-center gap-4 bg-primary text-white font-semibold px-8 py-4 text-base hover:bg-primary/90 hover:shadow-lg transition-all [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] group cursor-pointer"
              >
                <span>Conheça nossa essência</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            {/* Right Column: 8 Architectural Value Cards */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Scale,
                  title: "Ética e Transparência",
                  desc: "Clareza nas relações, confiança em cada decisão.",
                },
                {
                  icon: Compass,
                  title: "Excelência Técnica",
                  desc: "Precisão na execução, qualidade em cada detalhe.",
                },
                {
                  icon: HardHat,
                  title: "Segurança em Primeiro Lugar",
                  desc: "Prevenção em cada etapa, cuidado em cada escolha.",
                },
                {
                  icon: CalendarCheck,
                  title: "Cumprimento de Prazos",
                  desc: "Compromisso com cronogramas e entregas.",
                },
                {
                  icon: Leaf,
                  title: "Respeito ao Meio Ambiente",
                  desc: "Obras que constroem hoje, preservam o amanhã.",
                },
                {
                  icon: Users,
                  title: "Valorização das Pessoas",
                  desc: "Respeito, desenvolvimento e reconhecimento.",
                },
                {
                  icon: Lightbulb,
                  title: "Inovação Contínua",
                  desc: "Novas soluções para entregar o melhor sempre.",
                },
                {
                  icon: HeartHandshake,
                  title: "Responsabilidade Social",
                  desc: "Gerar impacto positivo onde atuamos.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="relative bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-primary/50 transition-all duration-300 p-4.5 rounded-sm flex items-center gap-4 group [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] cursor-default"
                >
                  {/* Subtle technical crosshair mark */}
                  <div className="absolute bottom-1.5 right-2 text-white/20 group-hover:text-primary/70 text-xs font-mono select-none transition-colors">
                    +
                  </div>

                  {/* Circular Orange Outlined Icon */}
                  <div className="w-12 h-12 rounded-full border border-primary/50 bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary/20 transition-all">
                    <item.icon className="w-5 h-5 text-primary" strokeWidth={1.8} />
                  </div>

                  {/* Text content */}
                  <div>
                    <h3 className="text-white font-display font-bold text-sm md:text-base leading-snug group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-xs leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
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
