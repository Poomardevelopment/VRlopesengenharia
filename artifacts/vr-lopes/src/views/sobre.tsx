"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import {
  Target,
  Compass,
  Heart,
  CheckCircle2,
  ArrowRight,
  Award,
  Lightbulb,
  Users,
  Shield,
  ShieldCheck,
  Gem,
  Building,
  Building2,
  Home,
  FileText,
  Scale,
  HardHat,
  CalendarCheck,
  Leaf,
  HeartHandshake
} from "lucide-react";
import heroImg from "@assets/generated_images/hero.jpg";

const valores = [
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
];

const pilaresSobre = [
  {
    icon: Award,
    title: "Excelência Técnica",
    desc: "Buscamos o mais alto rigor técnico e controle de qualidade em cada etapa, desde os testes de laboratório em materiais até o acabamento final das obras."
  },
  {
    icon: Lightbulb,
    title: "Inovação & Gestão",
    desc: "Utilizamos tecnologias modernas de planejamento, gestão integrada e métodos construtivos eficientes para otimizar prazos e reduzir desperdícios."
  },
  {
    icon: Users,
    title: "Responsabilidade & Pessoas",
    desc: "Comprometimento ativo com a segurança em canteiros de obras, conformidade ambiental rigorosa e suporte social contínuo à comunidade local."
  }
];

const certificacoes = [
  {
    title: "PBQP-H Nível A",
    desc: "Conformidade e certificação máxima no Programa Brasileiro da Qualidade e Produtividade do Habitat para construtoras."
  },
  {
    title: "ISO 9001:2015",
    desc: "Padrão internacional de sistema de gestão de qualidade que valida a excelência nos processos e governança."
  },
  {
    title: "Gestão Ambiental Ativa",
    desc: "Selos e conformidades pelas melhores práticas em gestão de resíduos sólidos e preservação ambiental nas obras."
  }
];

const areasAtuacaoSobre = [
  {
    icon: Building2,
    title: "Obras Públicas e Institucionais",
    desc: "Construção e reforma de escolas, creches, quadras esportivas e Unidades Básicas de Saúde (UBS)."
  },
  {
    icon: Shield,
    title: "Unidades das Forças Armadas",
    desc: "Obras, reformas e serviços especializados de manutenção em instalações militares com rigor e disciplina."
  },
  {
    icon: Home,
    title: "Residências de Médio e Alto Padrão",
    desc: "Construção de casas do projeto à entrega (Turnkey), com planejamento, acabamento fino e controle de qualidade."
  },
  {
    icon: Building,
    title: "Condomínios Residenciais e Comerciais",
    desc: "Reformas em áreas comuns, fachadas, coberturas, impermeabilização e manutenção preventiva/corretiva."
  },
  {
    icon: Building2,
    title: "Edificações Corporativas e Empresas",
    desc: "Reformas, adequações estruturais, modernização de layouts e manutenção predial contínua."
  },
  {
    icon: FileText,
    title: "Serviços Técnicos de Engenharia",
    desc: "Elaboração de projetos, laudos, vistorias técnicas, emissão de ART e diagnóstico de patologias construtivas."
  }
];

const diferenciaisTecnicos = [
  {
    title: "Equipe Técnica Qualificada",
    desc: "Profissionais preparados para acompanhar todas as etapas, da análise inicial à entrega da obra."
  },
  {
    title: "Metodologia BIM",
    desc: "Utilização do BIM para desenvolvimento, análise e compatibilização precisa de projetos."
  },
  {
    title: "Softwares de Engenharia (Revit)",
    desc: "Modelagem e detalhamento técnico com as ferramentas mais avançadas do setor."
  },
  {
    title: "Relatórios Fotográficos e Acompanhamento",
    desc: "Registro contínuo da evolução das atividades com total transparência para o cliente."
  },
  {
    title: "Ensaios e Controle Tecnológico",
    desc: "Verificação rigorosa de materiais, resistência de concreto e solos quando aplicável."
  },
  {
    title: "Garantia e Suporte Pós-Entrega",
    desc: "Garantia formal conforme normas vigentes e disponibilidade técnica após a conclusão."
  }
];

export function SobrePage() {
  if (false) return (
    <>
      <PageHeader title="Sobre a V.R. Lopes" subtitle="Engenharia, gestão e compromisso em cada obra." breadcrumbs={[{ label: "Sobre" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20">
        <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Como a empresa começou</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Experiência técnica transformada em soluções completas.</h2><div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground"><p>A V.R. Lopes nasceu a partir da experiência de profissionais da área de engenharia e construção civil, com o propósito de oferecer soluções completas para obras, reformas, manutenção e serviços de engenharia.</p><p>Ao longo de sua trajetória, ampliou sua atuação, passando a atender clientes dos setores público e privado, sempre buscando unir capacidade técnica, planejamento, qualidade executiva e compromisso com os resultados.</p><p>A gestão dos serviços é orientada pelo planejamento, controle de qualidade, acompanhamento técnico e compromisso com prazos e resultados, proporcionando ao cliente maior segurança desde a contratação até a conclusão e pós-entrega.</p></div></div>
          <div className="overflow-hidden rounded-3xl shadow-xl"><img src={heroImg.src} alt="Equipe e execução de engenharia da V.R. Lopes" width={900} height={600} loading="lazy" decoding="async" className="h-[420px] w-full object-cover" /></div>
        </div>
      </section>
      <section className="bg-muted/40 py-20">
        <div className="container mx-auto max-w-6xl px-6"><div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Estrutura e diferenciais técnicos</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Uma equipe qualificada em todas as etapas.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">O objetivo é oferecer segurança técnica, transparência, qualidade de execução e acompanhamento próximo durante todo o contrato.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[["Equipe técnica qualificada", "Profissionais preparados para acompanhar análise, planejamento, execução, controle e entrega."], ["Metodologia BIM", "Desenvolvimento, análise e compatibilização de projetos."], ["Relatórios e controle", "Relatórios fotográficos e ensaios quando necessários ao tipo de intervenção."], ["Garantia e suporte", "Garantia observando a natureza da intervenção, contrato, manuais aplicáveis e legislação vigente."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-border/70 bg-card p-6"><ShieldCheck className="mb-5 text-primary" size={26} /><h3 className="mb-2 text-lg font-display font-bold text-secondary dark:text-foreground">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div></div>
      </section>
      <section className="bg-background py-20">
        <div className="container mx-auto max-w-6xl px-6"><div className="mb-10 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Onde atuamos</p><h2 className="text-4xl font-display font-bold text-foreground md:text-5xl">Setores público e privado.</h2></div><div className="grid gap-5 md:grid-cols-2"><article className="rounded-2xl border border-border/70 bg-card p-7"><h3 className="mb-3 text-2xl font-display font-bold text-secondary dark:text-foreground">Obras públicas e institucionais</h3><p className="text-muted-foreground">Escolas, creches, quadras esportivas, Unidades Básicas de Saúde, instalações e adequações em unidades das Forças Armadas.</p></article><article className="rounded-2xl border border-border/70 bg-card p-7"><h3 className="mb-3 text-2xl font-display font-bold text-secondary dark:text-foreground">Patrimônio residencial e corporativo</h3><p className="text-muted-foreground">Residências de médio e alto padrão, condomínios residenciais e comerciais, empresas e edificações corporativas.</p></article></div><Link href="/contato" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary/90">Fale com a equipe <ArrowRight size={17} /></Link></div>
      </section>
    </>
  );
  return (
    <>
      <PageHeader
        title="Nossa Essência"
        subtitle="Engenharia, gestão e compromisso em cada obra no Amazonas e Região Norte."
        breadcrumbs={[{ label: "Sobre" }]}
        bgClass="bg-secondary"
      />

      {/* ── Story / Quem Somos ── */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Quem Somos</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Engenharia, gestão e compromisso em cada obra<span className="text-primary">.</span>
              </h2>

              <p className="text-xl text-foreground font-medium leading-relaxed mb-6">
                Nascemos a partir da experiência de profissionais da área de engenharia e construção civil, com o propósito de oferecer soluções completas para obras, reformas, manutenção e serviços de engenharia.
              </p>

              <div className="space-y-4 text-muted-foreground leading-relaxed text-base md:text-lg mb-8">
                <p>
                  Ao longo de nossa trajetória, ampliamos nossa atuação, passando a atender clientes dos setores público e privado, sempre buscando unir capacidade técnica, planejamento, qualidade executiva e compromisso com os resultados.
                </p>
                <p>
                  A gestão dos nossos serviços é orientada pelo planejamento, controle de qualidade, acompanhamento técnico rigoroso e compromisso com prazos e resultados, proporcionando ao cliente maior segurança desde a contratação até a conclusão e pós-entrega.
                </p>
                <p>
                  Priorizamos a contratação e capacitação da mão de obra local e a valorização das comunidades do Amazonas, entendendo que a engenharia de qualidade é um motor essencial para o desenvolvimento regional.
                </p>
              </div>

              {/* Micro-Stats Authority Bar */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60 max-w-lg">
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">2022</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Ano de Fundação</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">100%</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Rigor Técnico</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">AM</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Atuação no Amazonas</p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Image with Architectural Treatment */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/60 bg-secondary [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)]">
                <img
                  src={heroImg.src}
                  alt="VR Lopes Projetos e Construções"
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[450px] lg:h-[520px] object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-card/95 backdrop-blur-md p-5 rounded-xl border border-white/20 shadow-lg">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <Building2 size={22} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-secondary dark:text-foreground text-sm">VR Lopes Projetos e Construções</p>
                      <p className="text-xs text-muted-foreground">Soluções completas para construir e reformar</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 6 Principais Áreas de Atuação ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Segmentos Atendidos</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-secondary mb-4">
              Principais Áreas de Atuação
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Atuação ampla e especializada em diferentes frentes da construção civil e engenharia.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areasAtuacaoSobre.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white dark:bg-card border border-border/70 rounded-2xl p-7 shadow-xs hover:border-primary/40 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Estrutura e Diferenciais Técnicos ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Rigor e Tecnologia</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-secondary mb-4">
              Estrutura e Diferenciais Técnicos
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Equipe técnica qualificada e profissionais preparados para acompanhar todas as etapas, proporcionando segurança técnica, transparência e controle de ponta a ponta.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {diferenciaisTecnicos.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-2xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle2 size={18} className="text-primary shrink-0" />
                    <h3 className="font-display font-bold text-secondary dark:text-foreground text-base group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed pl-7">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Box de Garantia Oficial */}
          <div className="mt-12 p-8 bg-secondary/5 border border-primary/20 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 className="text-lg font-display font-bold text-secondary dark:text-foreground mb-1">
                Garantia e Suporte Técnico Pós-Entrega
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                “Oferecemos garantia para os serviços executados, observando a natureza de cada intervenção, as condições estabelecidas em contrato, os manuais de uso e manutenção aplicáveis e a legislação vigente.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Missão / Visão / Propósito (Fiel à Referência Visual) ── */}
      <section className="py-24 bg-muted/40 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Identidade Corporativa</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-secondary">Missão, Visão e Propósito</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">

            {/* Card 1: Missão */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-card border border-border/80 rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden border-b-4 border-b-secondary flex flex-col justify-between group"
            >
              {/* Background Watermark Target */}
              <div className="absolute top-4 right-4 text-primary/5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                <Target size={130} strokeWidth={1} />
              </div>

              <div className="relative z-10">
                {/* Icon Badge */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 shadow-2xs group-hover:bg-primary group-hover:text-white transition-colors">
                  <Target size={28} />
                </div>

                {/* Orange Dash */}
                <div className="w-8 h-[3px] bg-primary mb-4 rounded-full" />

                {/* Title */}
                <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground mb-4 group-hover:text-primary transition-colors">
                  Missão
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  Planejar, construir e transformar ambientes com excelência técnica, inovação e responsabilidade socioambiental, oferecendo soluções completas em engenharia, infraestrutura, manutenção e fornecimento de materiais, contribuindo para o desenvolvimento das cidades e para a melhoria da qualidade de vida das pessoas, promovendo também ações que incentivem o esporte, a cultura e a formação de cidadãos.
                </p>
              </div>
            </motion.div>

            {/* Card 2: Visão */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white dark:bg-card border border-border/80 rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden border-b-4 border-b-secondary flex flex-col justify-between group"
            >
              {/* Background Watermark Compass */}
              <div className="absolute top-4 right-4 text-primary/5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                <Compass size={130} strokeWidth={1} />
              </div>

              <div className="relative z-10">
                {/* Icon Badge */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 shadow-2xs group-hover:bg-primary group-hover:text-white transition-colors">
                  <Compass size={28} />
                </div>

                {/* Orange Dash */}
                <div className="w-8 h-[3px] bg-primary mb-4 rounded-full" />

                {/* Title */}
                <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground mb-4 group-hover:text-primary transition-colors">
                  Visão
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  Ser reconhecida até 2035 como uma das principais empresas de engenharia da Região Norte, referência nacional em obras públicas, empreendimentos residenciais de alto padrão, manutenções prediais e soluções integradas de engenharia, destacando-se pela qualidade, inovação, ética e compromisso com o desenvolvimento social.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Propósito (Dark Navy Card Highlight) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-secondary text-white rounded-2xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden border-b-4 border-b-primary flex flex-col justify-between group"
            >
              {/* Background Watermark Heart */}
              <div className="absolute top-4 right-4 text-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                <Gem size={130} strokeWidth={1} />
              </div>

              <div className="relative z-10">
                {/* Dark Icon Badge with Orange Gem */}
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-primary/40 flex items-center justify-center text-primary mb-6 shadow-2xs group-hover:bg-primary group-hover:text-white transition-colors">
                  <Gem size={28} />
                </div>

                {/* Orange Dash */}
                <div className="w-8 h-[3px] bg-primary mb-4 rounded-full" />

                {/* Title */}
                <h3 className="text-2xl font-display font-bold text-white mb-4">
                  Propósito
                </h3>

                {/* Description */}
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  Construir infraestrutura que transforma vidas e desenvolver pessoas capazes de transformar a sociedade.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Pilares Operacionais ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Pilares de Gestão</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl font-display font-bold text-secondary mb-4">Nossos Pilares Operacionais</h2>
            <p className="text-muted-foreground text-lg">
              As bases que garantem a sustentabilidade do nosso crescimento e a satisfação contínua de nossos parceiros.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pilaresSobre.map((pilar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl hover:border-primary/40 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <pilar.icon size={26} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                    {pilar.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                    {pilar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Nossos Valores (Blueprint Grid) ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        {/* Subtle Architectural Blueprint Grid & Crosshairs */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute bottom-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">O que nos guia</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Nossos Valores</h2>
            <p className="text-white/70 text-lg">
              Os princípios que sustentam cada metro quadrado que construímos e cada relação que estabelecemos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {valores.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-primary/50 transition-all duration-300 p-5 rounded-sm flex flex-col gap-3 group [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] cursor-default"
              >
                <div className="absolute bottom-1.5 right-2 text-white/20 group-hover:text-primary/70 text-xs font-mono select-none">
                  +
                </div>

                <div className="w-12 h-12 rounded-full border border-primary/50 bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary/20 transition-all">
                  <item.icon className="w-5 h-5 text-primary" strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="text-white font-display font-bold text-base leading-snug group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed mt-1">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Prêmios e Certificações ── */}
      {/* <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Conformidade e Qualidade</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl font-display font-bold text-secondary mb-4">Prêmios e Certificações</h2>
            <p className="text-muted-foreground text-lg">
              A atestação independente da nossa busca contínua pela melhoria de processos, sustentabilidade e conformidade.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {certificacoes.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl hover:border-primary/40 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <ShieldCheck size={28} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {cert.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ── CTA ── */}
      <section className="py-20 bg-secondary text-white relative overflow-hidden border-t border-border/40">
        <div className="absolute top-0 right-0 p-12 text-white/5 pointer-events-none">
          <Building2 size={160} />
        </div>
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 max-w-6xl">
          <div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
              Conheça nossas áreas de atuação
            </h3>
            <p className="text-white/70 text-lg">
              Soluções completas em engenharia pública, residencial, condomínios e materiais.
            </p>
          </div>

          <Link
            href="/atuacao"
            className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base whitespace-nowrap"
          >
            <span>Ver Áreas de Atuação</span>
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={18} />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
