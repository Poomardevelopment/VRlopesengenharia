"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { 
  ArrowRight, 
  BookOpen, 
  TreePine, 
  Users, 
  Heart,
  HeartHandshake,
  ShieldCheck,
  Building2,
  Recycle,
  CheckCircle2,
  Award
} from "lucide-react";
import heroImg from "@assets/generated_images/hero.jpg";

const pilares = [
  {
    icon: Users,
    title: "1. Contratação de Mão de Obra Local",
    desc: "Prioridade na contratação e valorização de trabalhadores da própria comunidade nas cidades onde executamos obras, gerando renda e movimentando a economia local no Amazonas.",
  },
  {
    icon: BookOpen,
    title: "2. Capacitação e Segurança Contínua",
    desc: "Treinamentos periódicos em normas regulamentadoras (NR-18, NR-35 e NR-10), qualificação técnica e aperfeiçoamento constante das equipes nos canteiros.",
  },
  {
    icon: Recycle,
    title: "3. Reaproveitamento e Redução de Perdas",
    desc: "Planejamento estruturado de quantitativos para evitar desperdícios, com reaproveitamento de sobras de agregados e controle rigoroso de insumos.",
  },
  {
    icon: TreePine,
    title: "4. Madeira e Insumos 100% Legais (DOF)",
    desc: "Uso exclusivo de madeiras com Documento de Origem Florestal (DOF / IBAMA) e homologação estrita de fornecedores comprometidos com a legislação ambiental.",
  },
  {
    icon: Building2,
    title: "5. Desenvolvimento Regional",
    desc: "Nossas obras no interior do Amazonas mobilizam fornecedores locais, impulsionam o comércio de bairro e constroem infraestruturas duradouras para a população.",
  },
  {
    icon: ShieldCheck,
    title: "6. Conduta Ética e Relações Dignas",
    desc: "Ambiente de trabalho seguro e respeitoso, cumprimento integral de todas as obrigações trabalhistas e respeito às comunidades vizinhas às obras.",
  },
];

export function ResponsabilidadePage() {
  if (false) return (
    <>
      <PageHeader title="Compromisso com as pessoas e os resultados" subtitle="Uma atuação responsável, com equipe qualificada, segurança técnica e suporte próximo ao cliente." breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Compromisso" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20"><div className="container mx-auto max-w-6xl px-6"><div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Nossa responsabilidade</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Qualidade executiva e respeito por cada contrato.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">A V.R. Lopes trabalha para oferecer segurança técnica, transparência, acompanhamento próximo e compromisso com os resultados em serviços públicos e privados.</p></div><div className="grid gap-5 md:grid-cols-3">{[["Equipe preparada", "Profissionais qualificados para acompanhar análise, planejamento, execução e entrega."], ["Segurança no trabalho", "A segurança faz parte do planejamento e segue os procedimentos e normas aplicáveis."], ["Pós-entrega", "Suporte técnico e garantia conforme a natureza da intervenção e as condições estabelecidas em contrato."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-border/70 bg-card p-7"><CheckCircle2 className="mb-5 text-primary" size={26} /><h3 className="mb-2 text-xl font-display font-bold text-secondary dark:text-foreground">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div></div></section>
    </>
  );
  return (
    <>
      <PageHeader
        title="Responsabilidade Socioambiental"
        subtitle="Construir com responsabilidade é valorizar quem trabalha, respeitar a legislação ambiental e gerar impacto positivo no Amazonas."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Responsabilidade Socioambiental" }]}
        bgClass="bg-secondary"
      />

      {/* ── 1. Manifesto Social ── */}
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
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Compromisso Real</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Construindo com ética e <br />
                <span className="text-primary">valorizando as pessoas.</span>
              </h2>

              <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
                <p className="text-foreground font-medium text-lg">
                  Acreditamos que uma engenharia de excelência começa pelo respeito aos trabalhadores, à comunidade e ao meio ambiente amazônico.
                </p>
                <p>
                  Priorizamos a contratação de mão de obra local em Manaus e nas cidades do interior do Amazonas, garantindo treinamento em segurança do trabalho, remuneração justa e qualificação prática que permanece como legado profissional para a comunidade.
                </p>
                <p>
                  No âmbito ambiental, trabalhamos exclusivamente com madeiras de origem florestal legalizada (DOF/IBAMA) e práticas de canteiro voltadas para a eficiência no uso de materiais e redução de perdas.
                </p>
              </div>

              {/* Micro Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60">
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">Local</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Mão de Obra do AM</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">100%</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Madeira com DOF</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">NRs</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Segurança em Canteiro</p>
                </div>
              </div>
            </motion.div>

            {/* Right Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/60 bg-secondary [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)]">
                <img
                  src={heroImg.src}
                  alt="VR Lopes Compromisso Social"
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[460px] object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-card/95 backdrop-blur-md p-5 rounded-xl border border-white/20 shadow-lg">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <HeartHandshake size={22} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-secondary dark:text-foreground text-sm">Engenharia Socioambiental</p>
                      <p className="text-xs text-muted-foreground">Valorização de pessoas e conformidade no Amazonas</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. Pilares Sociais (Grid 3x2) ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Ações e Práticas</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl font-display font-bold text-secondary mb-4">
              Práticas Responsáveis no Canteiro
            </h2>
            <p className="text-muted-foreground text-lg">
              Como transformamos nossos valores em ações concretas durante o dia a dia das obras.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pilares.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-8 bg-white dark:bg-card border border-border/80 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <p.icon size={26} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Legado & CTA (Blueprint Navy) ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute bottom-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Texto */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Legado na Região</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                Construindo infraestrutura com respeito ao Amazonas<span className="text-primary">.</span>
              </h2>

              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-xl font-light">
                Cada obra que entregamos reflete a nossa responsabilidade com as normas de engenharia, a valorização da força de trabalho local e a integridade em todas as relações contratuais.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/sobre"
                  className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
                >
                  <span>Conheça nossa essência</span>
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight size={18} />
                  </div>
                </Link>

                <a
                  href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20sobre%20uma%20parceria%20ou%20projeto."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/20 hover:border-primary hover:text-primary px-7 py-3.5 rounded-full font-semibold text-base transition-all cursor-pointer hover:shadow-xs"
                >
                  <span>Falar no WhatsApp</span>
                </a>
              </div>
            </div>

            {/* 4 Cards */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6">
              {[
                { value: "Amazonas", label: "Foco integral no estado" },
                { value: "Local", label: "Trabalhadores da região" },
                { value: "Segurança", label: "Treinamentos em NRs" },
                { value: "Legalidade", label: "Insumos com licença DOF" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xs text-center"
                >
                  <p className="text-2xl sm:text-3xl font-display font-bold text-primary mb-1">{item.value}</p>
                  <p className="text-xs text-white/70">{item.label}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
