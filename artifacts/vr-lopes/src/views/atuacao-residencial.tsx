"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { 
  ArrowRight, 
  CheckCircle2, 
  Shield, 
  Settings, 
  FileText, 
  HelpCircle, 
  Calendar, 
  Hammer, 
  Home,
  Key,
  DollarSign,
  Sparkles,
  MapPin,
  Maximize2
} from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import engResidencialImg from "@assets/generated_images/eng-residencial.jpg";

const beneficios = [
  {
    icon: Key,
    title: "Modalidade Chave na Mão (Turnkey)",
    desc: "Gerenciamos todo o ciclo: desde a aprovação de plantas e projetos complementares até a entrega limpa do imóvel pronto para morar."
  },
  {
    icon: DollarSign,
    title: "Previsibilidade Orçamentária",
    desc: "Planejamento orçamentário detalhado que evita gastos imprevistos e assegura que cada etapa seja executada estritamente no valor contratado."
  },
  {
    icon: Sparkles,
    title: "Acabamento de Altíssimo Padrão",
    desc: "Equipe especializada na instalação de porcelanatos de grandes formatos, esquadrias sob medida, iluminação cênica e marcenarias nobres."
  },
  {
    icon: Shield,
    title: "Garantia e Suporte Técnico",
    desc: "Garantia formal para os serviços executados conforme a natureza da intervenção, contrato e normas técnicas vigentes, com suporte pós-entrega."
  }
];

const etapas = [
  { 
    num: "01", 
    title: "Briefing & Estudo do Lote", 
    desc: "Alinhamento de expectativas com a família, análise topográfica do terreno e estudo preliminar de viabilidade." 
  },
  { 
    num: "02", 
    title: "Projetos Executivos & Aprovações", 
    desc: "Desenho arquitetônico 3D, cálculos estruturais, instalações e aprovação de alvará junto aos órgãos municipais e condomínio." 
  },
  { 
    num: "03", 
    title: "Construção com Engenheiro Dedicado", 
    desc: "Execução física com engenheiro residente, relatórios quinzenais de evolução de obra e controle rigoroso de cronograma." 
  },
  { 
    num: "04", 
    title: "Acabamento Fino & Entrega de Chaves", 
    desc: "Vistoria detalhada com checklist minucioso, limpeza pós-obra, emissão de ART e entrega do manual de uso da residência." 
  }
];

export function AtuacaoResidencialPage() {
  if (false) return <div />;
  return (
    <>
      <PageHeader
        title="Engenharia Residencial"
        subtitle="Construção de casas de alto padrão e reformas completas com alto nível de acabamento, pontualidade e gestão Turnkey."
        breadcrumbs={[{ label: "Áreas de Atuação", href: "/atuacao" }, { label: "Engenharia Residencial" }]}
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
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Residências Nobres</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Seu lar edificado com o mais alto rigor técnico e acabamento fino<span className="text-primary">.</span>
              </h2>

              <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed mb-8 font-light">
                <p className="text-foreground font-medium">
                  Uma residência de alto padrão exige atenção milimétrica a cada detalhe estrutural e estético. Somos especializados em transformar projetos arquitetônicos autorais em moradias duráveis, confortáveis e seguras.
                </p>
                <p>
                  Atuamos desde a fundação e infraestrutura até os acabamentos finos de alta complexidade. Nossas equipes são coordenadas por engenheiros experientes na gestão de insumos nobres, eficiência bioclimática e soluções sustentáveis voltadas ao clima quente e úmido do Amazonas.
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60">
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">Turnkey</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Gestão Completa</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">Garantia</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Suporte Pós-Obra</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">Zero</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Custos Ocultos</p>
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
                  src={engResidencialImg.src} 
                  alt="Residência de Alto Padrão VR Lopes" 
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
                      <Home size={22} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-secondary dark:text-foreground text-sm">Engenharia Residencial</p>
                      <p className="text-xs text-muted-foreground">Casas exclusivas em condomínios fechados</p>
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
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Nossos Diferenciais</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Diferenciais em Obras Residenciais
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Soluções inteligentes, contratos transparentes e total tranquilidade durante a construção do seu patrimônio.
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
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Jornada Construtiva</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Etapas da Construção do Seu Imóvel
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Acompanhamento passo a passo com relatórios fotográficos e conferência de cada marco físico.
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
                  Tecnologia e Precisão
                </h3>
              </div>

              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Cálculo Estrutural Computadorizado:</strong>
                  Dimensionamento milimétrico de armaduras de aço e concreto armado para evitar fissuras, patologias e desperdícios.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Locação a Laser e Nivelamento Digital:</strong>
                  Niveladores óticos e lasers para garantir prumo perfeito de alvenarias e paginações impecáveis de porcelanatos.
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
                  Normas Técnicas ABNT
                </h3>
              </div>

              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">NBR 15575 (Norma de Desempenho):</strong>
                  Garantia de conforto térmico, acústico, lumínico e durabilidade estrutural para toda a vida útil da casa.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">NBR 5410 & NBR 5626:</strong>
                  Instalações elétricas seguras contra sobrecargas e sistemas hidráulicos pressurizados e silenciosos.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── 5. Condomínios Atendidos em Destaque ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Presença Regional</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Presença nos Melhores Condomínios de Manaus
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Obras e reformas entregues em áreas nobres e condomínios fechados da capital amazonense.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-3">
                <MapPin size={16} />
                <span>Manaus – AM</span>
              </div>
              <h3 className="font-display font-bold text-xl text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                Condomínio Marina Rio Belo
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Construção e gerenciamento de residência unifamiliar de alto padrão, integrando áreas gourmet, piscina de borda infinita e automação residencial completa.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-3">
                <MapPin size={16} />
                <span>Manaus – AM</span>
              </div>
              <h3 className="font-display font-bold text-xl text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                Condominio Residencial Estoril
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Construção e gerenciamento de residência unifamiliar de alto padrão, integrando áreas gourmet, piscina de borda infinita e automação residencial completa.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-3">
                <MapPin size={16} />
                <span>Manaus – AM</span>
              </div>
              <h3 className="font-display font-bold text-xl text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                Vivenda das marinas
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Construção e gerenciamento de residência unifamiliar de alto padrão, integrando áreas gourmet, piscina de borda infinita e automação residencial completa.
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
                Condomínio Paradise River
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Execução de reforma integral, reforço estrutural e substituição de revestimentos finos com acompanhamento de engenharia e emissão de ART de reforma (NBR 16280).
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
              Perguntas Frequentes sobre Obras Residenciais
            </h2>
            <p className="text-muted-foreground text-base">
              Tire suas principais dúvidas sobre prazos, custos e contratação de obras residenciais.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                Vocês constroem em lotes próprios ou auxiliam na escolha do terreno?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Construímos no seu terreno e também oferecemos consultoria técnica prévia para avaliar a topografia, orientação solar e condições de solo do lote antes da compra ou do início dos projetos.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                Qual o prazo médio para construção de uma residência de alto padrão?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Uma residência de 250m² a 500m² costuma ser executada em um prazo de 6 a 12 meses, dependendo da complexidade do projeto estrutural e dos acabamentos contratados. Todo o cronograma é definido em contrato com marcos físicos claros.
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
                  Pronto para construir a casa dos seus sonhos?
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-lg leading-relaxed font-light">
                  Agende uma reunião com nossos engenheiros para apresentar sua ideia arquitetônica e receber uma estimativa técnica precisa.
                </p>
              </div>

              <a
                href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20constru%C3%A7%C3%A3o%20residencial%20de%20alto%20padr%C3%A3o."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base shrink-0"
              >
                <span>Solicitar Orçamento Residencial</span>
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
