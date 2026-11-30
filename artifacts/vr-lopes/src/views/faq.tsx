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
import { FAQ_ITEMS } from "@/data/faq";

const faqs = FAQ_ITEMS;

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
