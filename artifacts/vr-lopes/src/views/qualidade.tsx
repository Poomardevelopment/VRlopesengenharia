"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  FlaskConical,
  BookOpen,
  FileCheck2,
  Users,
  HardHat
} from "lucide-react";

const pilares = [
  {
    icon: Award,
    title: "1. Certificações & Padrões",
    desc: "Alinhamento integral aos parâmetros do PBQP-H (Programa Brasileiro da Qualidade e Produtividade do Habitat) e normas de gestão da qualidade ISO 9001:2015.",
  },
  {
    icon: FlaskConical,
    title: "2. Controle Tecnológico",
    desc: "Rigor absoluto no recebimento de agregados e insumos, com ensaios laboratoriais de compressão de concreto, asfalto e resistência de solo.",
  },
  {
    icon: ShieldCheck,
    title: "3. Garantia & Pós-Obra",
    desc: "Garantia formal para os serviços executados observando a natureza de cada intervenção, normas técnicas e condições contratuais, com suporte pós-entrega.",
  },
];

const compromissos = [
  {
    icon: Users,
    title: "Capacitação Profissional Contínua",
    desc: "Treinamento permanente da mão de obra operacional e atualização técnica do corpo de engenheiros em relação a novas tecnologias construtivas.",
  },
  {
    icon: FileCheck2,
    title: "Homologação e Rastreabilidade de Insumos",
    desc: "Parcerias com fornecedores certificados que comprovem a procedência legal e a conformidade técnica dos materiais estruturais e agregados.",
  },
  {
    icon: HardHat,
    title: "Segurança e Organização nos Canteiros",
    desc: "Manutenção de canteiros limpos, sinalizados e em estrita conformidade com a NR-18 e demais normas federais de segurança do trabalho.",
  },
  {
    icon: BookOpen,
    title: "Gestão Preventiva de Riscos Operacionais",
    desc: "Identificação e mitigação de desvios operacionais de forma preventiva antes que afetem prazos, orçamentos ou a integridade dos projetos.",
  },
];

export function QualidadePage() {
  if (false) return (
    <>
      <PageHeader title="Qualidade e acompanhamento técnico" subtitle="Planejamento, controle de qualidade e acompanhamento próximo durante todo o contrato." breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Qualidade" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20"><div className="container mx-auto max-w-6xl px-6"><div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Nosso método</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Mais segurança desde a contratação até a pós-entrega.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">A gestão dos serviços é orientada pela análise inicial, planejamento, acompanhamento técnico, controle de qualidade e compromisso com prazos e resultados.</p></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[["Equipe qualificada", "Profissionais preparados para acompanhar todas as etapas do serviço."], ["Planejamento", "Escopo, materiais, mão de obra, equipamentos, logística e cronograma."], ["Controle de qualidade", "Acompanhamento da execução e registros da evolução das atividades."], ["Suporte pós-entrega", "Disponibilidade técnica após a conclusão e garantia conforme o contrato."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-border/70 bg-card p-6"><ShieldCheck className="mb-5 text-primary" size={26} /><h3 className="mb-2 text-lg font-display font-bold text-secondary dark:text-foreground">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div><Link href="/contato" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary/90">Solicitar análise técnica <ArrowRight size={17} /></Link></div></section>
    </>
  );
  return (
    <>
      <PageHeader
        title="Política de Qualidade"
        subtitle="Nosso compromisso com a excelência construtiva, conformidade técnica e melhoria contínua em cada metro quadrado edificado."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Política de Qualidade" }]}
        bgClass="bg-secondary"
      />

      {/* ── 1. Manifesto de Qualidade ── */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Padrão Construtivo</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
              A qualidade como alicerce fundamental de cada entrega<span className="text-primary">.</span>
            </h2>

            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Para nós, a qualidade não é apenas um diferencial comercial, mas a essência que orienta todo o nosso método construtivo. Atuamos com controle tecnológico rigoroso para garantir edificações seguras, duráveis e em conformidade técnica integral.
            </p>
          </div>

          {/* 3 Pilares */}
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {pilares.map((pilar, i) => (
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

      {/* ── 2. Nossos Compromissos (Grid 2x2) ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Garantias Práticas</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Nossos Compromissos Operacionais
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Práticas sistemáticas adotadas em todas as etapas da obra para garantir fidelidade ao projeto.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {compromissos.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-7 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-2xs hover:border-primary/40 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {item.desc}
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
            Pronto para construir com padrão técnico de alto nível<span className="text-primary">?</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-light">
            Entre em contato com nossos engenheiros para apresentar seu projeto ou solicitar um orçamento detalhado com rigor e transparência.
          </p>
          <a
            href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20com%20os%20engenheiros%20sobre%20um%20projeto."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
          >
            <span>Falar com Nossos Engenheiros</span>
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={18} />
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
