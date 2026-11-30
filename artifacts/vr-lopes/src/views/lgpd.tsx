"use client";

import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ShieldAlert, Info, UserCheck, Mail, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useSiteSettings } from "@/components/site-settings-provider";
import { whatsappHref } from "@/lib/site-settings";

export function LGPDPage() {
  const settings = useSiteSettings();
  return (
    <>
      <PageHeader
        title="Conformidade LGPD"
        subtitle="Entenda como coletamos, armazenamos, protegemos e tratamos os seus dados pessoais em total conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "LGPD" }]}
        bgClass="bg-secondary"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl space-y-12">
          
          {/* Introdução */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary">Tratamento Seguro de Dados Pessoais</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Temos o compromisso inegociável de proteger a privacidade e a integridade das informações fornecidas por nossos usuários, candidatos a vagas, parceiros comerciais e clientes. Detalhamos abaixo nossas práticas em conformidade com a legislação brasileira.
            </p>
          </div>

          {/* Pilares LGPD */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <UserCheck size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Direitos Garantidos</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Você pode solicitar acesso, retificação, revogação de consentimento ou exclusão de seus dados a qualquer momento.
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <ShieldAlert size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Finalidade Específica</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Coletamos apenas dados estritamente necessários para propostas comerciais ou cadastro no Banco de Talentos.
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Info size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Transparência no tratamento</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Informamos quais dados são solicitados, por que são necessários e como você pode exercer seus direitos.
              </p>
            </div>
          </div>

          {/* Seções detalhadas */}
          <div className="border-t border-border/60 pt-10 space-y-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                1. Como e Quais Dados Coletamos?
              </h3>
              <p>
                Coletamos dados cadastrais básicos (como Nome Completo, E-mail, Telefone/WhatsApp e Área de Atuação) que você preenche voluntariamente em nossos formulários de <strong>Contato</strong> e de <strong>Banco de Talentos / Trabalhe Conosco</strong>. Não realizamos a coleta de dados sensíveis (origem racial, filiação partidária ou dados biométricos) em nosso portal web.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                2. Qual a Base Legal para o Tratamento?
              </h3>
              <p>
                Baseamo-nos primariamente no seu <strong>Consentimento</strong> livre e esclarecido (ao preencher e submeter os dados nos formulários), no <strong>Cumprimento de Obrigações Legais ou Regulatórias</strong>, ou para a <strong>Execução de Contratos Técnicos e Comerciais</strong> previamente solicitados por você.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                3. Canal para Atendimento LGPD
              </h3>
              <p className="mb-4">
                Para exercer seus direitos legais de acesso, alteração, portabilidade ou eliminação definitiva de dados pessoais da nossa base, entre em contato pelos nossos canais oficiais de atendimento:
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contato"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90"
                >
                  <span>Solicitar pelo formulário de contato</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref(settings, "Olá! Gostaria de tratar sobre uma solicitação referente à LGPD.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/50 px-5 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <FaWhatsapp size={16} aria-hidden="true" className="text-primary" />
                  <span>Atendimento via WhatsApp</span>
                </a>
                {settings.email ? (
                  <a
                    href={`mailto:${settings.email}?subject=${encodeURIComponent("Solicitação LGPD - VR Lopes Engenharia")}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/50 px-5 py-3 text-sm font-bold text-primary transition-colors hover:border-primary"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>{settings.email}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </>
  );
}
