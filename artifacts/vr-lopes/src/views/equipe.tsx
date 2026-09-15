"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import {
  ArrowRight,
  Linkedin,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Clock,
  ShieldCheck,
  Building2,
  Home,
  Layers,
  Users,
  Compass,
  HardHat,
  CheckCircle2,
  PhoneCall,
  UserCheck
} from "lucide-react";
// import p1Img from "@assets/generated_images/team-placeholder-1.jpg";
// import p2Img from "@assets/generated_images/team-placeholder-2.jpg";
// import p3Img from "@assets/generated_images/team-placeholder-3.jpg";
// import p4Img from "@assets/generated_images/team-placeholder-4.jpg";
// import p5Img from "@assets/generated_images/team-placeholder-5.jpg";

// const team = [
//   {
//     name: "Valéria Rodrigues Lopes",
//     role: "CEO & Diretora Executiva",
//     icon: ShieldCheck,
//     image: p1Img.src,
//     formacao: "Gestão Empresarial e Administração Estratégica",
//     crea: "CRA-AM Ativo",
//     especialidade: "Governança Corporativa, Planejamento Estratégico e Relações Institucionais",
//     experiencia: "Liderança executiva na condução e expansão de negócios de engenharia no Amazonas.",
//     bio: "Fundadora e CEO da VR Lopes LTDA, lidera o direcionamento estratégico, a política de governança corporativa, o compliance e a solidez institucional da empresa. Atua diretamente na articulação com órgãos contratantes, investidores e na consolidação do propósito de construir com excelência e legado na região Norte.",
//   },
//   {
//     name: "Welib Ferreira Santos",
//     role: "Engenheiro Civil e Eletricista – Responsável Técnico (RT)",
//     icon: Layers,
//     image: p2Img.src,
//     formacao: "Graduação em Engenharia Civil e Engenharia Elétrica",
//     crea: "CREA-AM Ativo (RT)",
//     especialidade: "Responsabilidade Técnica, Projetos Estruturais, Instalações Elétricas e Gestão de Obras",
//     experiencia: "Vasta experiência em engenharia multidisciplinar, coordenação de canteiros e logística fluvial no Amazonas.",
//     bio: "Engenheiro com dupla formação técnica e Responsável Técnico (RT) geral da VR Lopes LTDA. Conduz o controle tecnológico, emissão de ARTs, dimensionamento de estruturas em concreto/metálicas e conformidade com as normas ABNT e NRs em todas as frentes de trabalho públicas e privadas.",
//   },
//   {
//     name: "Fabiana da Silva Nascimento",
//     role: "Diretora Administrativa",
//     icon: UserCheck,
//     image: p5Img.src,
//     formacao: "Administração e Gestão de Contratos",
//     crea: "Administração & Controladoria",
//     especialidade: "Gestão de Suprimentos, Contratos Administrativos e Controladoria Financeira",
//     experiencia: "Sólida trajetória em controladoria, rotinas financeiras, compras e suporte a licitações.",
//     bio: "Lidera os departamentos administrativo, de suprimentos e financeiro da construtora. Assegura a eficiência nos fluxos de compras de insumos, conformidade fiscal, gestão de contratos com parceiros e atendimento ágil e transparente aos clientes da VR Lopes.",
//   },
//   {
//     name: "Kevin Ferreira Correa",
//     role: "Engenheiro Civil – Eng. Residencial e Condomínios",
//     icon: Home,
//     image: p4Img.src,
//     formacao: "Bacharel em Engenharia Civil",
//     crea: "CREA-AM Ativo",
//     especialidade: "Construções Residenciais de Alto Padrão, Reformas Prediais e Vistoria de Fachadas",
//     experiencia: "Especialista em obras Turnkey de luxo, laudos periciais e manutenção condominial.",
//     bio: "Responsável pela divisão de edificações residenciais de luxo e manutenção predial de condomínios. Especialista em impermeabilização, termografia diagnóstica e soluções estruturais com foco em acabamento fino e rigoroso cumprimento de cronogramas e orçamentos.",
//   },
//   {
//     name: "Joserbal Vieira",
//     role: "Engenheiro Civil – Eng. de Obras Públicas",
//     icon: Building2,
//     image: p3Img.src,
//     formacao: "Bacharel em Engenharia Civil",
//     crea: "CREA-AM Ativo",
//     especialidade: "Infraestrutura Urbana, Pavimentação Asfáltica, Drenagem e Edificações Públicas",
//     experiencia: "Ampla trajetória na gestão técnica de contratos governamentais e mobilização no interior do AM.",
//     bio: "Coordena as frentes de obras públicas, praças esportivas, unidades hospitalares e infraestrutura viária. Especialista em planilhas orçamentárias (SINAPI/EMOP), cronogramas físico-financeiros de medição e fiscalização de conformidade nos municípios do Amazonas.",
//   },
// ];

const diferenciaisEquipe = [
  {
    icon: Users,
    title: "Equipe Multidisciplinar",
    desc: "Engenheiros civis, eletricistas, administradores e encarregados integrados em um fluxo contínuo de gestão.",
  },
  {
    icon: Compass,
    title: "Domínio Regional Amazônico",
    desc: "Compreensão profunda das particularidades climáticas, regimes fluviais e logística de materiais no Amazonas.",
  },
  {
    icon: HardHat,
    title: "Segurança e Conformidade",
    desc: "Aplicação rigorosa das Normas Regulamentadoras (NR-18, NR-35, NR-10) com zero tolerância a riscos nos canteiros.",
  },
  {
    icon: BadgeCheck,
    title: "Compromisso com Prazos",
    desc: "Monitoramento contínuo com diário de obra digital para garantir entregas com fidelidade técnica e sem atrasos.",
  },
];

export function EquipePage() {
  return (
    <>
      <PageHeader
        title="Nossa Liderança"
        subtitle="Por trás de cada grande entrega, existe um corpo diretivo experiente, com rigor técnico, administrativo e operacional de ponta a ponta."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Nossa Equipe" }]}
        bgClass="bg-secondary"
      />

      {/* ── Fichas Técnicas dos Líderes (Cards Executivos - Comentado) ── */}
      {/* <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`h-full ${idx === 4 ? "lg:col-span-2 lg:max-w-3xl lg:mx-auto w-full" : ""}`}
              >
                <div className="group h-full bg-white dark:bg-card border border-border/80 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col sm:flex-row hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary">

                  <div className="sm:w-5/12 min-h-[300px] sm:min-h-full relative overflow-hidden bg-secondary [clip-path:polygon(28px_0,100%_0,100%_100%,0_100%,0_28px)] shrink-0">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />

                    <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-secondary/90 border-2 border-white/40 flex items-center justify-center text-primary shadow-md group-hover:bg-primary group-hover:text-white transition-colors">
                      <member.icon size={22} />
                    </div>
                  </div>

                  <div className="sm:w-7/12 p-6 sm:p-8 flex flex-col justify-between flex-1 text-left">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="w-[3px] h-3.5 bg-primary rounded-full shrink-0" />
                        <p className="text-primary font-bold uppercase tracking-wider text-xs">
                          {member.role}
                        </p>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-4 group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>

                      <div className="space-y-2 text-xs text-muted-foreground mb-5 bg-muted/40 p-4 rounded-xl border border-border/50">
                        <div className="flex items-start gap-2">
                          <GraduationCap size={15} className="text-primary shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-secondary dark:text-foreground">Formação:</span> {member.formacao}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <BadgeCheck size={15} className="text-primary shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-secondary dark:text-foreground">Registro:</span> {member.crea}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Briefcase size={15} className="text-primary shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-secondary dark:text-foreground">Especialidade:</span> {member.especialidade}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Clock size={15} className="text-primary shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-secondary dark:text-foreground">Experiência:</span> {member.experiencia}
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-medium">VR Lopes LTDA</span>
                      <span className="text-primary font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Corpo Diretivo Ativo <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ── Diferenciais da Equipe ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Padrão de Excelência</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl font-display font-bold text-secondary mb-4">
              Como Nossa Equipe Opera
            </h2>
            <p className="text-muted-foreground text-lg">
              Práticas consistentes que asseguram eficiência técnica, conformidade legal e agilidade de execução no Amazonas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {diferenciaisEquipe.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 bg-white dark:bg-card border border-border/70 rounded-2xl hover:border-primary/40 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                    <item.icon size={22} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-secondary dark:text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cultura & CTA (Blueprint Navy) ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute bottom-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[2px] w-10 bg-primary" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Nossa Cultura</span>
            <div className="h-[2px] w-10 bg-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Pessoas que constroem mais do que obras<span className="text-primary">.</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-light">
            Acreditamos que a excelência das obras começa pelo respeito e valorização das pessoas. Valorizamos o desenvolvimento contínuo, a segurança de cada profissional e o orgulho de construir a infraestrutura do futuro no Norte do Brasil.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20com%20a%20equipe%20de%20engenharia."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
            >
              <span>Fale com nossa equipe</span>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={18} />
              </div>
            </a>

            <Link
              href="/carreiras"
              className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/20 hover:border-primary hover:text-primary px-7 py-3.5 rounded-full font-semibold text-base transition-all cursor-pointer hover:shadow-xs"
            >
              <span>Trabalhe Conosco</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
