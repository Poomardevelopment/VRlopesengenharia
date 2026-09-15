"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { 
  Leaf, 
  Recycle, 
  Compass, 
  Droplets, 
  TreePine, 
  ShieldCheck, 
  ArrowRight,
  SunMedium,
  CheckCircle2
} from "lucide-react";

const pilaresEsg = [
  {
    icon: Leaf,
    title: "1. Preservação da Biodiversidade",
    desc: "Adoção de soluções de engenharia adaptadas ao relevo e flora amazônica, reduzindo movimentações de terra desnecessárias e supressões vegetais.",
  },
  {
    icon: Recycle,
    title: "2. Gestão Ativa de Resíduos",
    desc: "Coleta seletiva e triagem em canteiros de obra, com reaproveitamento de sobras de formas de madeira, agregados reciclados e destinação ambientalmente correta.",
  },
  {
    icon: Compass,
    title: "3. Logística Fluvial Sustentável",
    desc: "Otimização do transporte de insumos e maquinário pelas hidrovias da bacia amazônica, minimizando emissões de carbono e desgaste de vias terrestres.",
  },
];

const metasAmbientais = [
  {
    icon: Recycle,
    title: "Redução de Desperdício de Materiais",
    desc: "Modulação precisa de fôrmas, cálculo milimétrico de dosagem de concreto e corte planejado de ferragens para diminuir em até 20% a geração de entulho.",
  },
  {
    icon: Droplets,
    title: "Eficiência Hídrica nos Canteiros",
    desc: "Captação de água de chuva para lavagem de betoneiras, limpeza de pátios e reuso em argamassas não estruturais, economizando água potável.",
  },
  {
    icon: TreePine,
    title: "Madeira 100% com Origem Legal (DOF)",
    desc: "Aquisição estrita de insumos madeireiros que possuam o Documento de Origem Florestal emitido pelos órgãos ambientais competentes (IBAMA/IPAAM).",
  },
  {
    icon: ShieldCheck,
    title: "Proteção de Igarapés e Recursos Hídricos",
    desc: "Instalação de caixas de decantação e filtros de sedimentos para evitar que efluentes de canteiros atinjam os cursos d'água da bacia amazônica.",
  },
];

export function SustentabilidadePage() {
  if (false) return (
    <>
      <PageHeader title="Compromisso em cada obra" subtitle="Planejamento, qualidade executiva e responsabilidade na condução dos serviços contratados." breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Compromisso" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20"><div className="container mx-auto max-w-6xl px-6"><div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Gestão responsável</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Cuidar do patrimônio também é acompanhar bem a execução.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">A V.R. Lopes orienta os serviços por planejamento, controle de qualidade, acompanhamento técnico e suporte após a entrega, sempre considerando as características de cada intervenção.</p></div><div className="grid gap-5 md:grid-cols-3">{[["Planejamento", "Definição do escopo, materiais, equipe, logística e cronograma."], ["Qualidade executiva", "Acompanhamento das atividades e registros fotográficos quando aplicáveis."], ["Suporte técnico", "Disponibilidade durante a execução e no período de pós-entrega."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-border/70 bg-card p-7"><CheckCircle2 className="mb-5 text-primary" size={26} /><h3 className="mb-2 text-xl font-display font-bold text-secondary dark:text-foreground">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div><Link href="/contato" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary/90">Fale com a equipe <ArrowRight size={17} /></Link></div></section>
    </>
  );
  return (
    <>
      <PageHeader
        title="Compromisso Sustentável"
        subtitle="Construindo o futuro com responsabilidade ecológica, gestão inteligente de resíduos e respeito profundo à Amazônia."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Sustentabilidade" }]}
        bgClass="bg-secondary"
      />

      {/* ── 1. Manifesto de Sustentabilidade ── */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Engenharia Consciente</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
              Desenvolvimento de infraestrutura integrado à preservação ecológica<span className="text-primary">.</span>
            </h2>

            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Atuar no coração da bacia amazônica exige de nós um compromisso diferenciado com a sustentabilidade. Desenvolvemos métodos de construção que minimizam os impactos sobre a flora, a fauna e as comunidades locais, aliando o progresso da engenharia à preservação ambiental.
            </p>
          </div>

          {/* 3 Pilares ESG */}
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {pilaresEsg.map((pilar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 border-b-4 border-b-secondary"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                    <pilar.icon size={28} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                    {pilar.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {pilar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Metas Ambientais Práticas ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Ações Concretas</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Práticas Ambientais nos Canteiros
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Diretrizes operacionais executadas diariamente por nossos engenheiros e equipes de campo.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {metasAmbientais.map((meta, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-7 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-2xs hover:border-primary/40 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <meta.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg mb-2 group-hover:text-primary transition-colors">
                  {meta.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {meta.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. CTA Blueprint ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Engenharia moderna com respeito irrestrito ao meio ambiente<span className="text-primary">.</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-light">
            Conheça nossos projetos de infraestrutura pública e edificações com controle socioambiental em todo o Amazonas.
          </p>
          <Link
            href="/projetos"
            className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
          >
            <span>Ver Nossos Projetos</span>
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={18} />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
