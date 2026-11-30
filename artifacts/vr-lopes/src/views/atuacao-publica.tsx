"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/page-header";
import { 
  ArrowRight, 
  Shield, 
  Settings, 
  FileText, 
  MapPin,
  Building2,
  Ship,
  FileCheck2,
  HardHat
} from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import engPublicaImg from "@assets/generated_images/eng-publica.webp";
import { useSiteSettings } from "@/components/site-settings-provider";
import { whatsappHref } from "@/lib/site-settings";

const beneficios = [
  {
    icon: Shield,
    title: "Conformidade Legal & Governança",
    desc: "Alinhamento irrestrito com a Lei de Licitações (Lei nº 14.133/2021), contratos administrativos e exigências fiscalizatórias de Tribunais de Contas (TCE/TCU)."
  },
  {
    icon: FileCheck2,
    title: "Agilidade em Medições Técnicas",
    desc: "Emissão ágil de relatórios fotográficos digitalizados, ensaios laboratoriais e laudos de engenharia para agilizar as medições e liberações orçamentárias."
  },
  {
    icon: Ship,
    title: "Domínio Logístico Fluvial no Interior",
    desc: "Capacidade de mobilização de balsas, empurradores e maquinário pesado pelas calhas dos rios do Amazonas para locais isolados."
  },
  {
    icon: HardHat,
    title: "Segurança e Normas do Trabalho",
    desc: "Cumprimento rigoroso de todas as NRs de segurança ocupacional (NR-18, NR-35, NR-10) com proteção individual e coletiva nos canteiros."
  }
];

const etapas = [
  { 
    num: "01", 
    title: "Estudo de Edital & Orçamentação", 
    desc: "Análise minuciosa de projetos básicos, composições de custos unitários (SINAPI) e viabilidade executiva." 
  },
  { 
    num: "02", 
    title: "Mobilização & Logística", 
    desc: "Instalação rápida do canteiro, deslocamento fluvial de equipamentos pesados e contratação de mão de obra local." 
  },
  { 
    num: "03", 
    title: "Execução & Controle Tecnológico", 
    desc: "Diário de obra digital, ensaios laboratoriais contínuos de concreto/asfalto e supervisão técnica in-loco." 
  },
  { 
    num: "04", 
    title: "Medição & Entrega Definitiva", 
    desc: "Emissão de relatórios técnicos de conformidade, as-built e termo de recebimento definitivo da obra pública." 
  }
];

export function AtuacaoPublicaPage() {
  const settings = useSiteSettings();
  return (
    <>
      <PageHeader
        title="Engenharia Pública"
        subtitle="Execução de obras civis e serviços de infraestrutura governamental com total conformidade, transparência e rigor técnico."
        breadcrumbs={[{ label: "Áreas de Atuação", href: "/atuacao" }, { label: "Engenharia Pública" }]}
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
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Setor Governamental</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Infraestrutura urbana, predial e comunitária de alta solidez<span className="text-primary">.</span>
              </h2>

              <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed mb-8 font-light">
                <p className="text-foreground font-medium">
                  Atuamos na execução de obras públicas e institucionais nos âmbitos municipal, estadual e federal. Nossa estrutura técnica é preparada para atender as rígidas exigências técnicas e administrativas que os contratos governamentais demandam.
                </p>
                <p>
                  Atuamos na construção e reforma de escolas, creches, unidades de saúde (UBS), arenas esportivas, pavimentação asfáltica, drenagem e limpeza urbana, com orçamentação aderente às referências SINAPI, SICRO e Informativo SBC, garantindo durabilidade máxima mesmo sob as condições climáticas e geográficas mais desafiadoras da Região Norte.
                </p>
              </div>

              {/* Authority Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60">
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">100%</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">CNDs Atualizadas</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">CREA</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">ARTs Registradas</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">SINAPI</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Custos Padronizados</p>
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
                  src={engPublicaImg.src} 
                  alt="Obras de Engenharia Pública VR Lopes" 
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
                      <p className="font-display font-bold text-secondary dark:text-foreground text-sm">Engenharia Pública e Institucional</p>
                      <p className="text-xs text-muted-foreground">Obras com rigor licitatório e transparência</p>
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
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Diferenciais Técnicos</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Diferenciais em Obras Públicas e Institucionais
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Disciplina contratual, capacidade logística e equipe especializada na gestão de contratos públicos.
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
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Metodologia</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Fluxo e Etapas de Execução
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Metodologia transparente com rastreabilidade de dados do edital à entrega da chave.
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
                  Tecnologias Utilizadas
                </h3>
              </div>

              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Modelagem BIM e Planejamento Digital:</strong>
                  Integração 3D de projetos executivos com compatibilização para predição de interferências e orçamentos exatos.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Controle Tecnológico de Solos e Concreto:</strong>
                  Ensaios in-loco de compactação de solo, slump test e ensaios de rompimento de corpos de prova com laudo assinado.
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
                  <strong className="text-secondary dark:text-foreground block mb-1">NR-18 e NR-35 (SST Federal):</strong>
                  Diretrizes obrigatórias de segurança do trabalho nos canteiros, linhas de vida e proteção contra quedas.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">DNIT 013/2004-ES & NBRs da ABNT:</strong>
                  Normativas oficiais para pavimentação asfáltica, sub-base, drenagem pluvial e acessibilidade NBR 9050.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── 5. Casos de Sucesso Governamentais ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Entregas Reais</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Contratos & Casos em Destaque
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Exemplos de obras entregues em total conformidade com os órgãos contratantes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-3">
                <MapPin size={16} />
                <span>Amaturá – AM</span>
              </div>
              <h3 className="font-display font-bold text-xl text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                Quadras Esportivas e Pavimentação Urbana
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Implantação de complexos poliesportivos e pavimentação asfáltica de vias urbanas com mobilização logística completa de balsas pela calha do Rio Solimões.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-3">
                <MapPin size={16} />
                <span>Manaus – AM</span>
              </div>
              <h3 className="font-display font-bold text-xl text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                Hospital Militar de Área de Manaus (HMAM)
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Execução de contratos recorrentes de manutenção corretiva, engenharia civil estrutural, alvenaria e instalações elétricas e hidráulicas em instalações militares.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-3">
                <MapPin size={16} />
                <span>Manaus – AM</span>
              </div>
              <h3 className="font-display font-bold text-xl text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                Unidades Militares (12º B Sup, GAAAE e BCom)
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Execução de Galpão Classe II para o 12º Batalhão de Suprimentos e GAAAE, adequações no BCom, ampliação de estande de tiros e reforma de pavilhão de rancho.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 6. FAQ & 7. CTA Blueprint ── */}
      <section className="py-24 bg-muted/40 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-secondary mb-3">
              Perguntas Frequentes sobre Obras Públicas
            </h2>
            <p className="text-muted-foreground text-base">
              Dúvidas comuns sobre nossos contratos, certidões e mobilizações governamentais.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                Vocês possuem CNDs e atestados de capacidade técnica regularizados?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Sim, mantemos nossa regularidade jurídica, fiscal, trabalhista e previdenciária rigorosamente atualizada, com todas as Certidões Negativas de Débitos (CNDs Federal, Estadual e Municipal) ativas e atestados técnicos averbados no CREA-AM.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                Como é feito o planejamento logístico para municípios isolados do interior?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Possuímos estrutura e parcerias consolidadas de transporte fluvial por balsas e empurradores com monitoramento via satélite, o que nos permite mobilizar canteiros de obras com pontualidade para qualquer calha de rio no Amazonas.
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
                  Precisa de suporte técnico para obras públicas?
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-lg leading-relaxed font-light">
                  Nossos engenheiros estão disponíveis para reuniões técnicas, consultorias e orçamentação com base em tabelas SINAPI.
                </p>
              </div>

              <a
                href={whatsappHref(settings, "Olá! Gostaria de conversar sobre engenharia pública e obras institucionais.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base shrink-0"
              >
                <span>Falar com Nossos Engenheiros</span>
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
