"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import {
  Shield,
  CheckCircle2,
  Scale,
  ShieldCheck,
  Users,
  Briefcase,
  Mail,
  AlertTriangle,
  FileText,
  Lock,
  ArrowRight,
  Building2,
  Check
} from "lucide-react";

const pilares = [
  {
    icon: Shield,
    title: "1. Prevenção",
    desc: "Disseminação de valores éticos por meio de treinamentos periódicos, alinhamento rigoroso de conduta e identificação preventiva de riscos operacionais e regulatórios.",
  },
  {
    icon: Scale,
    title: "2. Detecção",
    desc: "Canais corporativos de comunicação, auditorias internas contínuas e fiscalização de processos para identificar com rapidez qualquer desvio técnico ou inconformidade.",
  },
  {
    icon: ShieldCheck,
    title: "3. Remediação",
    desc: "Investigação ágil realizada pelo comitê diretivo, aplicação de medidas corretivas cabíveis e atualização imediata dos planos de controle e contingência.",
  }
];

const diretrizes = [
  "Transparência integral em todas as licitações e execuções de contratos públicos.",
  "Tolerância zero para atos de corrupção, suborno, fraudes ou facilitação ilegal.",
  "Garantia de igualdade, respeito irrestrito às leis trabalhistas e prevenção ativa do assédio.",
  "Conformidade rigorosa com licenças e parâmetros legais de proteção ambiental e florestal.",
  "Escrituração contábil e fiscal transparente, 100% auditável e rastreável.",
  "Sigilo de dados comerciais e proteção da informação segundo a LGPD (Lei 13.709/2018)."
];

export function CompliancePage() {
  if (false) return (
    <>
      <PageHeader title="Transparência e compromisso" subtitle="Planejamento, acompanhamento técnico e clareza em cada etapa da contratação e execução." breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Transparência e compromisso" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20"><div className="container mx-auto max-w-6xl px-6"><div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Como trabalhamos</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Segurança para o cliente em cada decisão.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Nossa atuação combina capacidade técnica, planejamento, controle de qualidade, acompanhamento e compromisso com prazos e resultados.</p></div><div className="grid gap-5 md:grid-cols-3">{[["Escopo claro", "Levantamento das necessidades, projetos e especificações para definir a melhor solução."], ["Acompanhamento próximo", "Registro e acompanhamento das principais etapas da execução."], ["Responsabilidade contratual", "Garantia e suporte técnico observando a natureza do serviço, o contrato e a legislação aplicável."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-border/70 bg-card p-7"><ShieldCheck className="mb-5 text-primary" size={26} /><h3 className="mb-2 text-xl font-display font-bold text-secondary dark:text-foreground">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div><Link href="/contato" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary/90">Fale com a equipe <ArrowRight size={17} /></Link></div></section>
    </>
  );
  return (
    <>
      <PageHeader
        title="Governança e Compliance"
        subtitle="Nosso compromisso inegociável com a ética corporativa, gestão responsável e integridade operacional."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Governança e Compliance" }]}
        bgClass="bg-secondary"
      />

      {/* ── 1. Cultura de Integridade ── */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Cultura Corporativa</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Sustentando obras com ética, transparência e solidez jurídica<span className="text-primary">.</span>
              </h2>

              <p className="text-lg text-foreground font-medium leading-relaxed mb-4">
                Acreditamos que a solidez de uma construção inicia-se nas bases éticas que sustentam nossa gestão corporativa.
              </p>

              <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
                <p>
                  Nosso Programa de Compliance foi estabelecido para garantir que todas as nossas atividades sejam orientadas pela retidão, honestidade e absoluto cumprimento das legislações brasileiras.
                </p>
                <p>
                  Atuamos com conformidade ativa, garantindo que parceiros comerciais, órgãos públicos e clientes tenham a certeza de estar trabalhando com uma empresa idônea. Este compromisso dita a forma como gerenciamos nossas equipes nos canteiros, negociamos com fornecedores e entregamos infraestrutura no Amazonas.
                </p>
              </div>

              {/* Authority Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-border/60">
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">100%</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Conformidade Legal</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">Zero</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Tolerância a Fraudes</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">Auditável</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Gestão Fiscal e Contábil</p>
                </div>
              </div>
            </motion.div>

            {/* Right Card: Compliance Manifest */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="bg-secondary text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)] border-b-4 border-b-primary">
                {/* Background Crosshairs & Grid */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
                <div className="absolute top-6 right-6 text-primary/40 font-mono text-xl select-none">+</div>

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-primary/40 flex items-center justify-center text-primary mb-6 shadow-md">
                    <ShieldCheck size={30} />
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white mb-3">
                    Código de Integridade
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                    Nosso regulamento interno define a conduta obrigatória para todos os colaboradores, fornecedores e prestadores de serviço em obras públicas e privadas.
                  </p>

                  <div className="space-y-3 pt-4 border-t border-white/10 text-xs text-white/80">
                    <div className="flex items-center gap-2.5">
                      <Check size={16} className="text-primary shrink-0" />
                      <span>Alinhamento à Lei Anticorrupção (Lei nº 12.846/2013)</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check size={16} className="text-primary shrink-0" />
                      <span>Rastreabilidade em compras e contratações</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Check size={16} className="text-primary shrink-0" />
                      <span>Canal seguro de ouvidoria e denúncias</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. Estrutura de Governança (Cards 2 Colunas) ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Gestão Responsável</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Estrutura de Governança Corporativa
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Estruturamos nossos processos de tomada de decisão com foco em mitigar riscos operacionais, tributários e jurídicos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Comitê de Ética */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                  <Users size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                  Comitê de Ética e Conduta
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  Órgão colegiado composto por representantes das diretorias administrativa, operacional e técnica. É encarregado de apurar comunicações internas, gerir riscos de conduta profissional e manter atualizado nosso manual corporativo de boas práticas.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-border/40 flex items-center gap-2 text-xs font-semibold text-primary">
                <Shield size={14} />
                <span>Atuação independente e confidencial</span>
              </div>
            </motion.div>

            {/* Card 2: Auditoria Contábil */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                  <Briefcase size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                  Auditoria Contábil e Contratual
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  Todos os processos de aquisição de insumos, contratação de terceirizados e execuções licitatórias seguem estritas diretrizes de escrituração contábil, permitindo rastreabilidade financeira completa e prestação de contas auditável perante os órgãos de controle.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-border/40 flex items-center gap-2 text-xs font-semibold text-primary">
                <FileText size={14} />
                <span>Rastreabilidade de contratos e medições</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. Pilares do Programa de Compliance ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Metodologia</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Pilares do Programa de Compliance
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Nosso sistema de integridade opera continuamente através de três eixos fundamentais.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {pilares.map((pilar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between group hover:-translate-y-1 border-b-4 border-b-secondary"
              >
                {/* Background Watermark */}
                <div className="absolute top-4 right-4 text-primary/5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                  <pilar.icon size={110} strokeWidth={1} />
                </div>

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                    <pilar.icon size={28} />
                  </div>

                  <div className="w-8 h-[3px] bg-primary mb-4 rounded-full" />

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

      {/* ── 4. Diretrizes e Lei Anticorrupção ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Parâmetros Éticos</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Nossas Diretrizes de Conduta
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Compromissos transparentes que norteiam o dia a dia de cada colaborador e parceiro da construtora.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mb-12">
            {diretrizes.map((diretriz, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-start gap-4 p-5 bg-white dark:bg-card border border-border/70 rounded-xl shadow-2xs hover:border-primary/40 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <p className="text-foreground text-sm font-medium leading-relaxed">
                  {diretriz}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Aviso Anticorrupção */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-6 sm:p-8 bg-primary/10 border border-primary/25 rounded-2xl text-foreground">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary shrink-0">
              <AlertTriangle size={24} />
            </div>
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong className="text-secondary dark:text-foreground text-base block mb-1">
                Declaração Institucional de Conformidade e Lei Anticorrupção:
              </strong>
              Cumprimos integralmente os preceitos da <strong>Lei Anticorrupção Brasileira (Lei nº 12.846/2013)</strong>. Não toleramos nenhum tipo de facilitação, vantagens ilícitas ou suborno no relacionamento com agentes públicos ou privados. Toda a nossa equipe é instruída a recusar e relatar de forma imediata qualquer prática irregular em nossos processos.
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Canal de Integridade & CTA (Blueprint Navy) ── */}
      {/* <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute bottom-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[2px] w-10 bg-primary" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Canal Seguro</span>
            <div className="h-[2px] w-10 bg-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Canal de Integridade e Ouvidoria Corporativa<span className="text-primary">.</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-light">
            Nosso Código de Conduta e Integridade é um regulamento corporativo obrigatório. Para reportar suspeitas de descumprimento ético, enviar denúncias anônimas ou esclarecer dúvidas de governança, entre em contato seguro com o nosso Comitê de Ética.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:compliance@vrlopes.com.br"
              className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
            >
              <span>Contatar Comitê de Ética</span>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                <Mail size={18} />
              </div>
            </a>

            <a
              href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20um%20contato%20institucional%20com%20a%20diretoria%20da%20VR%20Lopes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/20 hover:border-primary hover:text-primary px-7 py-3.5 rounded-full font-semibold text-base transition-all cursor-pointer hover:shadow-xs"
            >
              <span>Fale com a Diretoria</span>
            </a>
          </div>
        </div>
      </section> */}
    </>
  );
}
