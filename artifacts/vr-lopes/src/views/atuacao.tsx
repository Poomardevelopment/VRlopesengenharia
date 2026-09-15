"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/page-header";
import { ArrowRight, Building2, Home, Building, PackageSearch, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import engPublicaImg from "@assets/generated_images/eng-publica.jpg";
import engResidencialImg from "@assets/generated_images/eng-residencial.jpg";
import engCondominiosImg from "@assets/generated_images/eng-condominios.jpg";
import engIndustrialImg from "@assets/generated_images/eng-industrial.png";

const areas = [
  {
    href: "/atuacao/residencial",
    icon: Home,
    tag: "Carro-Chefe Privado",
    title: "Construção de Casas e Residências de Alto Padrão",
    image: engResidencialImg.src,
    desc: "Do projeto à entrega, com gerenciamento técnico, planejamento, acompanhamento e rigoroso controle de qualidade executiva.",
    items: [
      "Construção de Residências de Médio e Alto Padrão",
      "Projetos Arquitetônicos e Complementares de Engenharia",
      "Gerenciamento Completo de Obras (Modalidade Turnkey)",
      "Reformas Residenciais Estruturais e Acabamento Fino",
      "Instalações Elétricas, Hidrossanitárias e Automação",
      "Impermeabilização Estrutural e Tratamento de Infiltrações",
    ],
  },
  {
    href: "/atuacao/condominios",
    icon: Building,
    tag: "Gestão Patrimonial & Condomínios",
    title: "Reformas e Manutenção de Condomínios",
    image: engCondominiosImg.src,
    desc: "Soluções completas para áreas comuns, fachadas, coberturas, impermeabilização, infiltrações, instalações e manutenção preventiva e corretiva.",
    items: [
      "Recuperação e Revitalização de Fachadas (NR-35)",
      "Impermeabilização e Tratamento de Infiltrações",
      "Reformas e Adequações de Áreas Comuns",
      "Manutenção Preventiva e Corretiva com ART",
      "Diagnóstico de Patologias Construtivas e Laudos",
      "Suporte Técnico e Relatórios para Assembleias",
    ],
  },
  {
    href: "/atuacao/publica",
    icon: Building2,
    tag: "Governamental & Forças Armadas",
    title: "Obras Públicas e Institucionais",
    image: engPublicaImg.src,
    desc: "Sólida experiência em escolas, creches, quadras esportivas, unidades de saúde (UBS) e instalações das Forças Armadas.",
    items: [
      "Escolas, Creches e Centros de Educação",
      "Unidades Básicas de Saúde (UBS) e Hospitais",
      "Obras, Reformas e Manutenção em Unidades Militares",
      "Quadras Esportivas e Complexos Comunitários",
      "Reformas e Manutenção de Prédios Públicos",
      "Pavimentação Asfáltica e Drenagem Urbana",
    ],
  },
  {
    href: "/atuacao/materiais",
    icon: PackageSearch,
    tag: "Serviços Complementares",
    title: "Fornecimento de Materiais e Logística",
    image: engIndustrialImg.src,
    desc: "Fornecimento de materiais de construção e logística de transporte integrada para assegurar a agilidade dos serviços contratados.",
    items: [
      "Fornecimento de Materiais de Construção",
      "Logística e Transporte Fluvial e Rodoviário",
      "Areia Lavada, Seixo Rolado, Cimento e Agregados",
      "Madeiras Certificadas com DOF",
      "Blocos e Tijolos Cerâmicos Estruturais",
      "Insumos para Obras Públicas e Privadas",
    ],
  },
];

const matrizServicos = [
  {
    categoria: "Construção e Engenharia",
    itens: [
      "Construção de obras públicas e institucionais",
      "Construção de casas e residências de alto padrão",
      "Projetos arquitetônicos e complementares de engenharia",
      "Obras e adequações em unidades militares",
      "Obras comerciais e corporativas"
    ]
  },
  {
    categoria: "Reformas e Manutenção",
    itens: [
      "Reformas e manutenção de prédios públicos",
      "Reformas residenciais",
      "Reformas e manutenção de condomínios",
      "Reformas e manutenção de empresas",
      "Recuperação e revitalização de fachadas",
      "Impermeabilização e tratamento de infiltrações"
    ]
  },
  {
    categoria: "Serviços Técnicos de Engenharia",
    itens: [
      "Inspeções e vistorias técnicas",
      "Laudos técnicos e periciais",
      "Emissão de ART (Anotação de Responsabilidade Técnica)",
      "Relatórios técnicos e fotográficos",
      "Diagnóstico de patologias construtivas",
      "Acompanhamento e gerenciamento de obras"
    ]
  },
  {
    categoria: "Serviços Complementares",
    itens: [
      "Fornecimento de materiais de construção",
      "Logística e transporte de materiais relacionados aos serviços contratados"
    ]
  }
];

export function AtuacaoPage() {
  if (false) return (
    <>
      <PageHeader title="Áreas de atuação" subtitle="Três frentes principais e serviços complementares para construir, reformar e cuidar do seu patrimônio." breadcrumbs={[{ label: "Áreas de Atuação" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Organização da atuação</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Residencial, condomínios e obras públicas e institucionais.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">A V.R. Lopes atende clientes dos setores público e privado com capacidade técnica, planejamento, controle de qualidade e acompanhamento próximo.</p></div>
          <div className="grid gap-6 md:grid-cols-3">
            {areas.slice(0, 3).map((area) => <Link key={area.href} href={area.href} className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"><div className="h-56 overflow-hidden"><img src={area.image} alt={area.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div><div className="p-6"><h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground group-hover:text-primary">{area.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.desc}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Conheça esta frente <ArrowRight size={16} /></span></div></Link>)}
          </div>
        </div>
      </section>
      <section className="bg-muted/40 py-20">
        <div className="container mx-auto max-w-7xl px-6"><div className="mb-10 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Além das três frentes</p><h2 className="text-3xl font-display font-bold text-foreground md:text-4xl">Serviços para acompanhar cada etapa.</h2></div><div className="grid gap-5 md:grid-cols-3"><article className="rounded-2xl border border-border/70 bg-card p-6"><h3 className="mb-3 text-xl font-display font-bold text-secondary dark:text-foreground">Reformas e manutenção</h3><p className="text-sm leading-relaxed text-muted-foreground">Prédios públicos, residências, condomínios, empresas, fachadas, impermeabilização e infiltrações.</p></article><article className="rounded-2xl border border-border/70 bg-card p-6"><h3 className="mb-3 text-xl font-display font-bold text-secondary dark:text-foreground">Serviços técnicos</h3><p className="text-sm leading-relaxed text-muted-foreground">Inspeções, vistorias, laudos, ART, relatórios técnicos e fotográficos, patologias construtivas e gerenciamento.</p></article><article className="rounded-2xl border border-border/70 bg-card p-6"><h3 className="mb-3 text-xl font-display font-bold text-secondary dark:text-foreground">Serviços complementares</h3><p className="text-sm leading-relaxed text-muted-foreground">Fornecimento de materiais e logística de transporte relacionados aos serviços contratados.</p></article></div></div>
      </section>
    </>
  );
  return (
    <>
      <PageHeader
        title="Áreas de Atuação"
        subtitle="Da engenharia à execução: soluções completas para construir, reformar e cuidar do seu patrimônio."
        breadcrumbs={[{ label: "Áreas de Atuação" }]}
        bgClass="bg-secondary"
      />

      {/* ── 4 Frentes Principais ── */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="space-y-16">
            {areas.map((area, idx) => (
              <motion.div
                key={area.href}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-12 gap-0 rounded-3xl overflow-hidden border border-border/80 shadow-md hover:shadow-2xl transition-all duration-500 bg-white dark:bg-card group hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary ${
                  idx % 2 === 1 ? "lg:[direction:rtl]" : ""
                }`}
              >
                {/* Imagem com Corte Chanfrado e Sobreposição */}
                <div
                  className={`lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-secondary overflow-hidden [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)] ${
                    idx % 2 === 1 ? "lg:[direction:ltr]" : ""
                  }`}
                >
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/30 to-transparent" />

                  {/* Badge Flutuante Circular */}
                  <div className="absolute top-6 left-6 w-14 h-14 rounded-full bg-secondary border-4 border-white dark:border-card flex items-center justify-center text-primary shadow-xl group-hover:bg-primary group-hover:text-white transition-colors">
                    <area.icon size={26} />
                  </div>
                </div>

                {/* Conteúdo Descritivo e Serviços */}
                <div
                  className={`lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-between ${
                    idx % 2 === 1 ? "lg:[direction:ltr]" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-primary font-bold uppercase tracking-wider text-xs">
                        {area.tag}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-secondary dark:text-foreground mb-4 group-hover:text-primary transition-colors">
                      {area.title}
                    </h2>

                    <p className="text-muted-foreground text-base sm:text-lg mb-8 leading-relaxed font-light">
                      {area.desc}
                    </p>

                    {/* Lista de Serviços em Grid */}
                    <div className="mb-8 p-6 bg-muted/30 rounded-2xl border border-border/50">
                      <p className="text-xs font-bold uppercase tracking-wider text-secondary dark:text-foreground mb-3">
                        Serviços & Frentes Atendidas:
                      </p>
                      <ul className="grid sm:grid-cols-2 gap-2.5">
                        {area.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/80">
                            <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group/btn cursor-pointer shadow-md text-base self-start"
                  >
                    <span>Conhecer Detalhes da Atuação</span>
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover/btn:translate-x-0.5 transition-transform">
                      <ArrowRight size={18} />
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Matriz Completa de Serviços Oferecidos ── */}
      <section className="py-24 bg-muted/40 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Portfólio de Soluções</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-secondary mb-4">
              Serviços Oferecidos
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Soluções integradas de engenharia civil, reformas prediais, serviços técnicos e suprimentos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {matrizServicos.map((bloco, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 shadow-xs hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/60">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <h3 className="text-xl font-display font-bold text-secondary dark:text-foreground">
                    {bloco.categoria}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {bloco.itens.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                      <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Box de Garantia dos Serviços */}
          <div className="mt-12 p-8 bg-secondary/5 border border-primary/20 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 className="text-lg font-display font-bold text-secondary dark:text-foreground mb-1">
                Garantia dos Serviços Executados
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                “Oferecemos garantia para os serviços executados, observando a natureza de cada intervenção, as condições estabelecidas em contrato, os manuais de uso e manutenção aplicáveis e a legislação vigente.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Blueprint Navy ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[2px] w-10 bg-primary" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Consultoria de Engenharia</span>
            <div className="h-[2px] w-10 bg-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Tem um projeto ou demanda de obra em mente<span className="text-primary">?</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-light">
            Nossa equipe técnica multidisciplinar está à disposição para analisar memoriais, planilhas quantitativas e propor soluções com alto rigor executivo.
          </p>

          <a
            href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20com%20a%20equipe%20t%C3%A9cnica%20sobre%20uma%20obra."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
          >
            <span>Falar com Nossa Equipe Técnica</span>
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={18} />
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
