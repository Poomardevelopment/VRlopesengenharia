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
  Package,
  Ship,
  FileCheck2,
  TreePine,
  Layers,
  Scale,
  Truck
} from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import engIndustrialImg from "@assets/generated_images/eng-industrial.png";

const diferenciais = [
  {
    icon: Ship,
    title: "Logística Fluvial Integrada",
    desc: "Estrutura dedicada de balsas e empurradores com monitoramento 24h, garantindo o abastecimento regular de obras em qualquer município do interior amazonense."
  },
  {
    icon: FileCheck2,
    title: "Materiais com Laudos e Certificação",
    desc: "Rigorosa triagem de laboratório para assegurar que cimentos, areia, seixo e brita possuam granulometria correta e laudos técnicos oficiais."
  },
  {
    icon: Scale,
    title: "Conformidade Fiscal e NF-e",
    desc: "Processos de emissão ágil de Notas Fiscais Eletrônicas com total rastreabilidade de lote, simplificando a prestação de contas com órgãos governamentais."
  },
  {
    icon: Package,
    title: "Contratos de Fornecimento Programado",
    desc: "Opção de fornecimento contínuo por cronograma de obra, com garantia de volume reservado e proteção contra oscilações de preço no mercado."
  }
];

const insumos = [
  {
    icon: Layers,
    title: "Areia Lavada & Seixo Rolado",
    desc: "Areia fina, média e grossa com teor mínimo de impurezas orgânicas, e seixo rolado selecionado para concreto de alta resistência."
  },
  {
    icon: Package,
    title: "Cimento Portland & Cal",
    desc: "Cimento ensacado (CP-II e CP-IV) e fornecimento a granel para grandes fundações, argamassas estruturais e pavimentação."
  },
  {
    icon: TreePine,
    title: "Madeiras Certificadas com DOF",
    desc: "Tábuas para fôrmas, pontaletes, vigas e caibros de origem 100% legal com Documento de Origem Florestal emitido pelos órgãos ambientais."
  },
  {
    icon: Hammer,
    title: "Blocos e Artefatos Estruturais",
    desc: "Blocos de concreto celular, tijolos cerâmicos estruturais, tubos de concreto para drenagem e cimento-cola industrializado."
  }
];

const etapas = [
  { 
    num: "01", 
    title: "Cotação & Planilha de Insumos", 
    desc: "Análise quantitativa de materiais, especificação técnica de marcas homologadas e cronograma de datas de entrega." 
  },
  { 
    num: "02", 
    title: "Faturamento & Emissão de NF-e", 
    desc: "Processamento contábil e emissão da documentação fiscal em total conformidade com os requisitos do comprador." 
  },
  { 
    num: "03", 
    title: "Embarque Rodoviário ou Fluvial", 
    desc: "Carregamento assistido em caminhões caçamba ou estivagem em balsas para travessias fluviais na bacia amazônica." 
  },
  { 
    num: "04", 
    title: "Descarga & Conferência de Lote", 
    desc: "Entrega no canteiro de obras com pesagem eletrônica comprovada e assinatura do romaneio de recebimento." 
  }
];

export function AtuacaoMateriaisPage() {
  if (false) return <div />;
  return (
    <>
      <PageHeader
        title="Fornecimento de Materiais"
        subtitle="Suprimento de agregados minerais, cimento, madeiras certificadas e insumos civis com logística rodoviária e fluvial no Amazonas."
        breadcrumbs={[{ label: "Áreas de Atuação", href: "/atuacao" }, { label: "Fornecimento de Materiais" }]}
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
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Cadeia de Suprimentos</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-6 leading-tight">
                Os insumos certos, com laudos técnicos e entrega pontual<span className="text-primary">.</span>
              </h2>

              <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed mb-8 font-light">
                <p className="text-foreground font-medium">
                  O atraso de materiais é o maior inimigo do cronograma de uma obra. Estruturamos uma operação de suprimentos com capacidade logística para fornecer areia, seixo, cimento, madeiras certificadas e insumos civis para construtoras e contratos governamentais.
                </p>
                <p>
                  Atendemos empreendimentos de grande porte na capital Manaus e contratos em municípios de difícil acesso no interior do Amazonas, garantindo conformidade técnica de lote, pesagem eletrônica precisa e respeito rigoroso aos prazos de desembarque.
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60">
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">DOF</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Madeira Legal</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">Balsas</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Logística Fluvial</p>
                </div>
                <div className="border-l-3 border-primary pl-4">
                  <p className="text-2xl md:text-3xl font-display font-bold text-secondary">ABNT</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">Laudos Oficiais</p>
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
                  src={engIndustrialImg.src} 
                  alt="Fornecimento de Materiais e Logística VR Lopes" 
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
                      <Truck size={22} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-secondary dark:text-foreground text-sm">Fornecimento de Materiais</p>
                      <p className="text-xs text-muted-foreground">Abastecimento contínuo rodoviário e fluvial</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. Insumos Fornecidos (Grid 2x2) ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Catálogo de Insumos</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Materiais e Insumos Civis de Alta Qualidade
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Soluções completas para canteiros de obras de pequeno, médio e grande porte.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {insumos.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex items-start gap-5 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                  <item.icon size={28} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-secondary dark:text-foreground text-xl mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Diferenciais Logísticos (Grid 4 colunas) ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Vantagens Operacionais</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Diferenciais de Nossa Logística
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Estrutura robusta para movimentar grandes tonelagens com pontualidade e segurança.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {diferenciais.map((ben, i) => (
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

      {/* ── 4. Etapas de Suprimento ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Fluxo de Fornecimento</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Como Funciona a Contratação de Insumos
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Processo ágil e transparente da cotação formalizada até a descarga no canteiro.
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

      {/* ── 5. Tecnologias & Normas (2 Colunas) ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10">
            
            {/* Tecnologias */}
            <div className="bg-white dark:bg-card border border-border/70 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Settings size={22} />
                </div>
                <h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground">
                  Controle e Rastreamento
                </h3>
              </div>

              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Rastreamento Satelital de Frota Fluvial:</strong>
                  Monitoramento 24h de balsas e comboios nos rios Solimões e Negro com previsão precisa de atracação.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Pesagem Eletrônica Calibrada:</strong>
                  Balanças rodoviárias e carregadeiras automatizadas para garantir a cubagem e tonelagem exata de agregados.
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
                  <strong className="text-secondary dark:text-foreground block mb-1">NBR 7211 (Agregados para Concreto):</strong>
                  Ensaios granulométricos contínuos para garantir a resistência mecânica ideal das misturas de concreto e asfalto.
                </li>
                <li className="p-4 bg-muted/30 rounded-xl border border-border/40">
                  <strong className="text-secondary dark:text-foreground block mb-1">Controle Ambiental e DOF (IBAMA):</strong>
                  Rastreabilidade obrigatória de toda a madeira utilizada em fôrmas, andaimes e estruturas de canteiro.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. FAQ & 7. CTA Blueprint ── */}
      <section className="py-24 bg-muted/40 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-secondary mb-3">
              Perguntas Frequentes sobre Suprimentos
            </h2>
            <p className="text-muted-foreground text-base">
              Esclareça dúvidas sobre cotações, faturamento e logística para o interior do estado.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                Vocês entregam agregados e cimento em municípios do interior do Amazonas?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Sim. Realizamos operações completas de transporte fluvial com balsas para diversas calhas de rios do Amazonas, com agendamento prévio de carregamento e desembarque seguro.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 py-2 shadow-2xs">
              <AccordionTrigger className="font-display font-bold text-secondary dark:text-foreground hover:text-primary text-base">
                É possível fechar contratos de fornecimento contínuo com preços travados?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-2">
                Sim. Para construtoras e contratos públicos de longo prazo, oferecemos contratos de fornecimento programado que asseguram reserva de estoque e estabilidade de custos durante a obra.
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
                  Precisa de cotação rápida para sua obra?
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-lg leading-relaxed font-light">
                  Envie sua planilha de quantitativos para nosso setor de suprimentos e receba uma proposta com os melhores prazos e condições do Amazonas.
                </p>
              </div>

              <a
                href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20cota%C3%A7%C3%A3o%20de%20materiais%20de%20constru%C3%A7%C3%A3o."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base shrink-0"
              >
                <span>Solicitar Cotação de Materiais</span>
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
