"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/page-header";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { 
  MessageCircle, 
  HelpCircle, 
  FileText, 
  Clock, 
  MapPin, 
  ShieldCheck,
  Search,
  ArrowRight,
  CreditCard,
  Building2,
  CalendarCheck
} from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    category: "Orçamentos & Custos",
    question: "Quanto custa um projeto ou a execução de uma obra?",
    answer: "O valor depende das características de cada empreendimento, como área construída, padrão de acabamento, complexidade dos projetos, localização e serviços necessários. Por isso, realizamos uma análise técnica personalizada para desenvolver um orçamento adequado a cada cliente."
  },
  {
    category: "Prazos & Gestão",
    question: "Quanto tempo demora a execução de um empreendimento?",
    answer: "O prazo varia conforme o porte e a complexidade da obra. Após a definição do escopo, elaboramos o planejamento e o cronograma detalhado dos serviços, permitindo que você acompanhe todas as principais etapas da execução."
  },
  {
    category: "Região & Logística",
    question: "Vocês atendem outros estados além do Amazonas?",
    answer: "Nossa atuação é concentrada no Amazonas, mas avaliamos demandas em outros estados conforme o porte, localização e características do empreendimento."
  },
  {
    category: "Pagamento & Contratação",
    question: "Vocês realizam ou facilitam financiamentos?",
    answer: "Não atuamos como instituição financeira. Entretanto, fornecemos todos os documentos técnicos, projetos, memoriais, orçamentos e ART necessários para processos de financiamento bancário junto à instituição de sua escolha."
  },
  {
    category: "Orçamentos & Custos",
    question: "Como funciona o processo de elaboração do orçamento?",
    answer: "Inicialmente, nossa equipe realiza o levantamento das suas necessidades e, quando necessário, uma visita técnica ao local. A partir das informações coletadas, projetos e especificações, avaliamos materiais, mão de obra, equipamentos, logística e prazo de execução para elaboração da proposta comercial."
  },
  {
    category: "Prazos & Gestão",
    question: "Qual o prazo médio para envio de uma proposta?",
    answer: "Após a realização da visita técnica e o recebimento das informações necessárias, buscamos encaminhar a proposta comercial em até 48 horas, exceto para obras ou serviços de maior complexidade que exijam levantamentos, projetos ou estudos complementares."
  },
  {
    category: "Garantias & Normas",
    question: "Vocês oferecem garantia após a entrega das chaves ou conclusão dos serviços?",
    answer: "Sim. Oferecemos garantia para os serviços executados de acordo com a natureza de cada intervenção, condições contratuais, orientações de uso e manutenção e legislação aplicável. Nossa equipe também permanece disponível para suporte técnico durante o período de pós-entrega."
  },
  {
    category: "Garantias & Normas",
    question: "Como é garantida a segurança do trabalho nos canteiros de obras?",
    answer: "A segurança faz parte do planejamento de todas as nossas obras. Fornecemos os Equipamentos de Proteção Individual (EPIs) e Coletiva (EPCs) necessários e contamos com equipe qualificada para orientar e dar suporte aos colaboradores, observando rigorosamente as normas regulamentadoras aplicáveis a cada serviço."
  },
  {
    category: "Orçamentos & Custos",
    question: "É realizada visita técnica?",
    answer: "Sim. Antes do início dos serviços, nossa equipe realiza visita técnica para avaliar as condições do local, levantar informações e definir a melhor solução de engenharia. Durante a execução, também realizamos visitas e acompanhamentos técnicos contínuos para controle de qualidade."
  },
  {
    category: "Orçamentos & Custos",
    question: "A visita técnica é gratuita ou possui custo?",
    answer: "A visita técnica inicial é realizada para levantamento e elaboração da proposta. Quando houver necessidade de ensaios laboratoriais, testes especiais ou equipamentos específicos, poderá haver cobrança pelo serviço técnico. Caso a execução seja posteriormente contratada conosco, o valor previamente acordado desse serviço poderá ser abatido do contrato."
  },
  {
    category: "Pagamento & Contratação",
    question: "Quais formas de pagamento são aceitas?",
    answer: "Trabalhamos com flexibilidade e transparência para atender pessoas físicas, empresas e órgãos públicos. Aceitamos pagamentos via PIX, transferência bancária, cartão, além de medições parceladas por etapas concluídas do cronograma físico-financeiro da obra."
  }
];

const categories = [
  "Todos",
  "Orçamentos & Custos",
  "Prazos & Gestão",
  "Garantias & Normas",
  "Pagamento & Contratação",
  "Região & Logística"
];

export function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === "Todos" || faq.category === selectedCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHeader
        title="Perguntas Frequentes"
        subtitle="Esclareça suas principais dúvidas sobre formas de pagamento, orçamentos, prazos, garantias e nossos processos técnicos no Amazonas."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "FAQ" }]}
        bgClass="bg-secondary"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          
          {/* ── Search and Filters ── */}
          <div className="mb-12 space-y-6">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Busque por termos como 'pagamento', 'garantia', 'orçamento', 'prazos'..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border/80 bg-white dark:bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm sm:text-base shadow-sm"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary text-white shadow-sm scale-105"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* ── Accordion List ── */}
          <Accordion type="single" collapsible className="w-full space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-item-${index}`}
                  className="bg-white dark:bg-card border border-border/70 rounded-2xl px-6 sm:px-8 py-2 shadow-2xs hover:border-primary/40 hover:shadow-md transition-all duration-300 group"
                >
                  <AccordionTrigger className="text-left font-display font-bold text-secondary dark:text-foreground group-hover:text-primary transition-colors text-base sm:text-lg py-4 hover:no-underline">
                    <span className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors shrink-0" />
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pt-3 pb-5 border-t border-border/40 mt-1">
                    <p>{faq.answer}</p>
                    <div className="mt-4 pt-3 border-t border-border/30 flex items-center justify-between text-xs text-primary font-semibold">
                      <span>Categoria: {faq.category}</span>
                      <span className="text-muted-foreground font-normal">VR Lopes LTDA</span>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))
            ) : (
              <div className="p-12 text-center bg-muted/20 border rounded-2xl">
                <HelpCircle className="mx-auto text-primary/40 mb-3" size={40} />
                <p className="font-display font-bold text-secondary text-lg">Nenhuma pergunta encontrada</p>
                <p className="text-muted-foreground text-sm mt-1">Tente pesquisar por outro termo ou selecione a categoria "Todos".</p>
              </div>
            )}
          </Accordion>

          {/* ── CTA Card (Blueprint Navy) ── */}
          <div className="mt-20 p-8 sm:p-12 bg-secondary text-white rounded-3xl relative overflow-hidden shadow-xl border-b-4 border-b-primary">
            {/* Blueprint grid texture */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
            <div className="absolute top-6 right-6 text-primary/40 font-mono text-xl select-none pointer-events-none">+</div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                  <MessageCircle size={14} />
                  <span>Atendimento Direto no WhatsApp</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                  Ainda tem alguma dúvida específica?
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-lg leading-relaxed font-light">
                  Nossa equipe de engenharia e atendimento técnico está pronta para responder suas dúvidas sobre projetos, orçamentos e prazos.
                </p>
              </div>

              <a
                href="https://wa.me/5592981141243?text=Ol%C3%A1!%20Gostaria%20de%20tirar%20uma%20d%C3%BAvida%20com%20a%20equipe%20de%20engenharia."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base shrink-0"
              >
                <span>Falar no WhatsApp</span>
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
