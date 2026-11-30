"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ArrowRight, Building2, Shield, Landmark, CheckCircle2 } from "lucide-react";

const clientes = [
  { name: "Hospital Militar de Área de Manaus (HMAM)", tipo: "Militar / Federal", sigla: "HMAM", logoSrc: "/client-logos/hmam.png" },
  { name: "Comissão Regional de Obras da 12ª Região (CRO/12)", tipo: "Militar / Federal", sigla: "CRO/12", logoSrc: "/client-logos/cro12.png" },
  { name: "12º Batalhão de Suprimentos", tipo: "Militar / Federal", sigla: "12º B SUP", logoSrc: "/client-logos/12-batalhao-suprimentos.png" },
  { name: "Comando de Apoio da Aeronáutica", tipo: "Militar / Federal", sigla: "COMGAP", logoSrc: "/client-logos/comando-aeronautica.png" },
  { name: "Batalhão de Comunicações de Selva (BCom Sel)", tipo: "Militar / Federal", sigla: "BCOM SEL", logoSrc: "/client-logos/bcom-sel.png" },
  { name: "Grupo de Artilharia Antiaérea de Autodefesa (GAAAE)", tipo: "Militar / Federal", sigla: "GAAAE", logoSrc: "/client-logos/gaaae.png" },
  { name: "Prefeitura Municipal de Amaturá – AM", tipo: "Municipal", sigla: "PMA", logoSrc: "/client-logos/prefeitura-amatura.png" },
  { name: "Esgotec Saneamento", tipo: "Privado", sigla: "ESGOTEC", logoSrc: "/client-logos/esgotec.png" },
  { name: "Paiva Construções", tipo: "Privado", sigla: "PAIVA", logoSrc: "/client-logos/paiva-construcoes.png" },
  { name: "Condomínio Residencial Paradise River", tipo: "Privado", sigla: "PARADISE", logoSrc: "/client-logos/paradise-river.png" },
  { name: "Condomínio Marina Rio Belo", tipo: "Privado", sigla: "MARINA", logoSrc: "/client-logos/marina-rio-belo.png" },
];

const tipoConfig: Record<string, { badge: string }> = {
  "Militar / Federal": { badge: "bg-secondary text-white border-white/20" },
  "Municipal": { badge: "bg-primary/15 text-primary border-primary/30" },
  "Privado": { badge: "bg-muted text-foreground border-border" },
};

export function ClientesPage() {
  if (false) return (
    <>
      <PageHeader title="Setores atendidos" subtitle="Atuação para clientes dos setores público e privado, de acordo com a natureza de cada empreendimento." breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Setores atendidos" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20">
        <div className="container mx-auto max-w-6xl px-6"><div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Experiência de atuação</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Soluções para diferentes contextos de obra.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">A V.R. Lopes atende demandas públicas, institucionais, residenciais, condominiais, comerciais e corporativas com acompanhamento técnico e planejamento.</p></div><div className="grid gap-5 md:grid-cols-2"><article className="rounded-2xl border border-border/70 bg-card p-7"><h3 className="mb-3 text-2xl font-display font-bold text-secondary dark:text-foreground">Setor público e institucional</h3><p className="text-muted-foreground">Escolas, creches, quadras esportivas, Unidades Básicas de Saúde e instalações das Forças Armadas.</p></article><article className="rounded-2xl border border-border/70 bg-card p-7"><h3 className="mb-3 text-2xl font-display font-bold text-secondary dark:text-foreground">Setor privado</h3><p className="text-muted-foreground">Residências de médio e alto padrão, condomínios residenciais e comerciais, empresas e edificações corporativas.</p></article></div><Link href="/contato" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary/90">Fale com a equipe <ArrowRight size={17} /></Link></div>
      </section>
    </>
  );
  return (
    <>
      <PageHeader
        title="Nossos Clientes"
        subtitle="A confiança de instituições públicas de rigor militar e grandes nomes do setor privado comprova nossa capacidade técnica e compromisso ético."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Clientes" }]}
        bgClass="bg-secondary"
      />

      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* Intro */}
          <div className="mb-16 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Quem Confia em Nós</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Parceiros que reconhecem a excelência e o rigor técnico<span className="text-primary">.</span>
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                Ao longo de nossa trajetória, desenvolvemos soluções para importantes instituições públicas e privadas na Região Norte do Brasil. A diversidade da nossa carteira reflete nossa capacidade de atender diferentes segmentos com a mesma disciplina operacional.
              </p>
            </motion.div>
          </div>

          {/* Segmentos em 3 Colunas */}
          <div className="grid sm:grid-cols-3 gap-6 mb-20">
            {[
              { icon: Shield, title: "Setor Militar e Federal", desc: "Atendimento a bases militares, hospitais de área e comandos conforme o escopo de cada contrato." },
              { icon: Landmark, title: "Setor Público Municipal", desc: "Obras e serviços para prefeituras municipais, conforme as necessidades de cada contratação." },
              { icon: Building2, title: "Setor Privado e Condomínios", desc: "Incorporadoras, condomínios residenciais e empresas com demandas de obras e manutenção." },
            ].map((seg, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                    <seg.icon size={26} />
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-3 text-lg">{seg.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{seg.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Client list */}
          <div className="border-t border-border/60 pt-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-[2px] w-8 bg-primary" />
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-secondary dark:text-foreground">
                Carteira de Clientes e Contratos
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {clientes.map((cliente, i) => {
                const cfg = tipoConfig[cliente.tipo] || tipoConfig["Privado"];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white dark:bg-card border border-border/70 rounded-2xl p-6 shadow-2xs hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex items-start gap-4 group"
                  >
                    <div
                      className="relative flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-muted/30 px-3 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground"
                      role="img"
                      aria-label={`Logo de ${cliente.name}`}
                    >
                      <span className="text-primary">{cliente.sigla}</span>
                      {cliente.logoSrc && (
                        <img
                          src={cliente.logoSrc}
                          alt=""
                          aria-hidden="true"
                          width={160}
                          height={100}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full bg-white object-contain p-2"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                    </div>

                    <div className="flex-1">
                      <p className="mb-2 font-display text-base font-bold leading-snug text-secondary transition-colors group-hover:text-primary dark:text-foreground">
                        {cliente.name}
                      </p>
                      <span className={`inline-block text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${cfg.badge}`}>
                        {cliente.tipo}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* CTA Blueprint Navy */}
      <section className="py-20 bg-secondary text-white relative overflow-hidden border-t border-border/40">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-6 right-6 text-primary/40 font-mono text-xl select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 max-w-6xl">
          <div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
              Quer fazer parte da nossa carteira de sucesso?
            </h3>
            <p className="text-white/70 text-base md:text-lg">
              Entre em contato e apresente seu projeto para nossa equipe de engenharia e consultoria técnica.
            </p>
          </div>

          <a
            href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20apresentar%20um%20projeto%20para%20a%20equipe%20de%20engenharia."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base shrink-0"
          >
            <span>Fale Conosco no WhatsApp</span>
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={18} />
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
