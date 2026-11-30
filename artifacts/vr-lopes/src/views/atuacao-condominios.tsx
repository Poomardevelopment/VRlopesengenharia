"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/page-header";
import { 
  ArrowRight, 
  Shield, 
  Settings, 
  FileText, 
  Hammer, 
  Building2,
  VolumeX,
  FileCheck2,
  HardHat,
  Droplets
} from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import engCondominiosImg from "@assets/generated_images/eng-condominios.webp";
import { useSiteSettings } from "@/components/site-settings-provider";
import { whatsappHref } from "@/lib/site-settings";

const beneficios = [
  {
    icon: VolumeX,
    title: "Mínima Interferência na Rotina",
    desc: "Cronograma de trabalho planejado para mitigar ruídos, controle de poeira e isolamento de áreas comuns para não impactar a circulação dos moradores."
  },
  {
    icon: HardHat,
    title: "Equipe Própria Certificada (NR-35)",
    desc: "Mão de obra contratada e qualificada com exames periódicos em dia, treinamento para trabalho em altura e supervisão direta de engenheiro civil."
  },
  {
    icon: Shield,
    title: "Segurança e Proteção Coletiva",
    desc: "Instalação de linhas de vida chumbadas, redes de proteção contra quedas de materiais e seguro de responsabilidade civil em todas as intervenções."
  },
  {
    icon: FileCheck2,
    title: "Apoio Completo ao Síndico e Assembleias",
    desc: "Apresentação de relatórios fotográficos, pareceres técnicos e laudos periciais para respaldar o conselho e facilitar a aprovação em assembleia."
  }
];

const etapas = [
  { 
    num: "01", 
    title: "Vistoria Técnica & Diagnóstico", 
    desc: "Inspeção in-loco com termografia e ensaios não destrutivos para mapear patologias de fachada, trincas e infiltrações ocultas." 
  },
  { 
    num: "02", 
    title: "Planejamento & Proposta Modular", 
    desc: "Definição de cronograma físico-financeiro, plano de segurança e flexibilidade de pagamento para aprovação condominial." 
  },
  { 
    num: "03", 
    title: "Execução Isolada & Sinalizada", 
    desc: "Isolamento temporário das áreas de trabalho, proteção de veículos no pátio e aplicação de insumos de alta durabilidade." 
  },
  { 
    num: "04", 
    title: "Emissão de ART & Manual Predial", 
    desc: "Entrega do laudo de conclusão de obra, emissão da Anotação de Responsabilidade Técnica (ART) e manual de manutenção preventiva." 
  }
];

export function AtuacaoCondominiosPage() {
  const settings = useSiteSettings();
  return (
    <>
      <PageHeader
        title="Engenharia para Condomínios"
        subtitle="Manutenção predial preventiva, recuperação de fachadas e reformas estruturais com segurança, mínima interferência e valorização patrimonial."
        breadcrumbs={[{ label: "Áreas de Atuação", href: "/atuacao" }, { label: "Eng. para Condomínios" }]}
        bgClass="bg-secondary"
      />

      {/* ── 1. Visão Geral / Apresentação ── */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Gestão Patrimonial</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Manutenção predial inteligente, segura e com respaldo técnico<span className="text-primary">.</span>
              </h2>

              <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed mb-8 font-light">
                <p className="text-foreground font-medium">
                  Manutenções e reformas prediais em condomínios exigem planejamento cirúrgico. Possuímos larga vivência em executar restaurações de fachadas, impermeabilizações de lajes, reformas de guaritas e reforços estruturais em condomínios residenciais e comerciais em Manaus.
                </p>
                <p>
                  Aliamos segurança máxima nas atividades em altura (NR-35) com controle rigoroso de poeira e entulho, respeitando as convenções internas e garantindo a paz e tranquilidade dos condôminos e moradores.
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60">
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">NBR 16280</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Reformas Seguras</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">NR-35</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Equipe Certificada</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">ART</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Laudo Registrado</p>
                </div>
              </div>
            </motion.div>

            {/* Imagem com corte chanfrado */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/60 bg-secondary [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)]">
                <img 
                  src={engCondominiosImg.src} 
                  alt="Manutenção Condominial VR Lopes" 
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[450px] object-cover filter grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-card/95 backdrop-blur-md p-5 rounded-xl border border-white/20 shadow-lg">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <Building2 size={22} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-secondary dark:text-foreground text-sm">Engenharia para Condomínios</p>
                      <p className="text-xs text-muted-foreground">Restauração predial e valorização patrimonial</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. Benefícios / Diferenciais (Grid 2x2) ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Vantagens para Síndicos</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Diferenciais em Serviços Condominiais
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Segurança jurídica para a gestão do síndico e valorização concreta dos imóveis do condomínio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {beneficios.map((ben, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white dark:bg-card border border-border/70 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary"
              >
                <div>
                  <div className="w-13 h-13 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                    <ben.icon size={26} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                    {ben.title}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {ben.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Etapas de Execução ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Fluxo Técnico</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Passo a Passo das Obras Condominiais
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Processo estruturado para garantir previsibilidade, transparência e segurança jurídica.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {etapas.map((etapa, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-7 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-2xs hover:border-primary/40 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-5xl font-display font-black text-primary/25 leading-none block mb-4 group-hover:text-primary transition-colors">
                    {etapa.num}
                  </span>
                  <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg mb-2">
                    {etapa.title}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {etapa.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Ensaios Não Destrutivos ── */}
          <div className="mt-16 pt-16 border-t border-border/60">
            <div className="max-w-3xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">
                  Ensaios Não Destrutivos
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-secondary">
                Avaliação estrutural e predial sem intervenções invasivas
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6 items-stretch">
              <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:border-primary/40 hover:shadow-lg transition-all flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Hammer size={22} />
                  </div>
                  <h4 className="font-display font-bold text-secondary dark:text-foreground text-lg leading-snug">
                    Ensaio Não Destrutivo em Estruturas de Concreto – Esclerometria
                  </h4>
                </div>
                <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                  <p>
                    O ensaio de esclerometria é um método não destrutivo utilizado para avaliar a dureza superficial do concreto em elementos estruturais, como pilares, vigas, lajes e paredes de concreto armado.
                  </p>
                  <p>
                    O equipamento utilizado é o esclerômetro de reflexão, também conhecido como martelo de Schmidt.
                  </p>
                </div>
              </div>

              <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:border-primary/40 hover:shadow-lg transition-all flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Droplets size={22} />
                  </div>
                  <h4 className="font-display font-bold text-secondary dark:text-foreground text-lg leading-snug">
                    Ensaios e testes de estanqueidade em edificações
                  </h4>
                </div>
                <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                  <p>
                    Na engenharia civil, os testes de estanqueidade são utilizados para identificar vazamentos em instalações de gás, água, esgoto, sistemas de impermeabilização e outras redes prediais.
                  </p>
                  <p>
                    Esses ensaios podem ser não destrutivos, permitindo avaliar as instalações sem quebrar paredes, pisos ou revestimentos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Tecnologias & Normas (2 Colunas) ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10">
            
            {/* Tecnologias */}
            <div className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Settings size={22} />
                </div>
                <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground">
                  Diagnóstico e Segurança
                </h3>
              </div>

              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Termografia Infravermelha:</strong>
                  Câmeras térmicas de alta resolução para identificar pontos de umidade oculta, vazamentos em prumadas e descolamentos de pastilhas.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Plataformas e Balancins Elétricos Certificados:</strong>
                  Equipamentos de acesso em altura com dupla trava mecânica e cabos de aço redundantes conforme a NR-18.
                </li>
              </ul>
            </div>

            {/* Normas */}
            <div className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <FileText size={22} />
                </div>
                <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground">
                  Normas Técnicas Oficiais
                </h3>
              </div>

              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">NBR 5674 (Manutenção de Edificações):</strong>
                  Diretrizes oficiais para o plano de manutenção predial periódica e preservação da garantia dos sistemas construtivos.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">NBR 16280 (Reforma em Edificações):</strong>
                  Controle de projetos e supervisão de reformas para resguardar a integridade estrutural e a responsabilidade civil do síndico.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── 5. FAQ & 6. CTA Blueprint ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-secondary mb-3">
              Perguntas Frequentes de Síndicos e Condôminos
            </h2>
            <p className="text-muted-foreground text-base">
              Dúvidas comuns sobre orçamentos, aprovação em assembleia e garantias prediais.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                Vocês fornecem laudos técnicos para apresentação em assembleias de condomínio?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Sim. Fornecemos relatórios detalhados com fotos, parecer técnico de anomalias, plano de trabalho e orçamentos modulares, além de participação de nossos engenheiros em assembleias para esclarecimento direto aos moradores.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                Como é garantida a segurança dos veículos e moradores durante a reforma da fachada?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Instalamos bandejas de proteção, telas de contenção de detritos e lonas protetoras em vagas de garagem próximas, além de isolamento visual e sinalização clara de pedestres para garantir zero acidentes.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* CTA Blueprint */}
          <div className="mt-16 p-8 sm:p-12 bg-secondary text-white rounded-3xl relative overflow-hidden shadow-xl border-b-4 border-b-primary">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
            <div className="absolute top-6 right-6 text-primary/40 font-mono text-xl select-none pointer-events-none">+</div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                  Precisa de vistoria técnica no seu condomínio?
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-lg leading-relaxed font-light">
                  Solicite uma visita técnica de diagnóstico com nossa equipe de engenharia para avaliar as necessidades do seu condomínio.
                </p>
              </div>

              <a
                href={whatsappHref(settings, "Olá! Gostaria de solicitar uma vistoria técnica predial para o meu condomínio.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base shrink-0"
              >
                <span>Solicitar Vistoria Predial</span>
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight size={18} />
                </div>
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
