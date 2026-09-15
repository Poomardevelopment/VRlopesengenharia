"use client";

import { PageHeader } from "@/components/page-header";
import { FileText, Edit, ShieldAlert } from "lucide-react";

export function TermosPage() {
  return (
    <>
      <PageHeader
        title="Termos de Uso"
        subtitle="Regras e condições para a navegação segura e utilização dos recursos disponíveis em nosso portal."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Termos de Uso" }]}
        bgClass="bg-secondary"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl space-y-12">
          
          {/* Introdução */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary">Termos e Condições Gerais</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Ao acessar, navegar ou preencher qualquer formulário em nosso site, você declara estar ciente e de pleno acordo com as regras estabelecidas nestes Termos de Uso. Caso não concorde com alguma disposição, recomendamos não prosseguir na navegação.
            </p>
          </div>

          {/* Destaques */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FileText size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Propriedade Intelectual</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Todo o conteúdo visual, plantas conceituais, marcas, logos e textos expostos pertencem exclusivamente à nossa empresa.
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Edit size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Uso Permitido</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Proibido o uso comercial não autorizado, raspagem automatizada ou reprodução das imagens dos projetos.
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <ShieldAlert size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Responsabilidade</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                O usuário responde civil e criminalmente pelo envio de dados inverídicos ou tentativas de invasão aos sistemas.
              </p>
            </div>
          </div>

          <div className="border-t border-border/60 pt-10 space-y-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                1. Direitos sobre Projetos Residenciais e Engenharia
              </h3>
              <p>
                Os projetos arquitetônicos exibidos em nosso portfólio digital são propriedade intelectual nossa e de nossos projetistas licenciados. A exibição pública não confere licença de uso para construção externa de terceiros. A replicação física das plantas e fachadas sem contrato comercial vigente configura violação de direitos autorais protegida pela Lei de Propriedade Intelectual.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                2. Limitações de Responsabilidade Técnica
              </h3>
              <p>
                As informações técnicas, especificações de materiais e simulações estéticas contidas no site têm caráter informativo. Um orçamento executivo final ou contrato de obra depende obrigatoriamente de visita técnica local de nossos engenheiros, sondagem de solo e aprovação de memorial descritivo assinado pelas partes.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                3. Conduta de Navegação
              </h3>
              <p>
                É expressamente proibido o uso de robôs, crawlers, scrapers ou outros processos automatizados para extrair informações do nosso site. Também é vedado qualquer comportamento que possa corromper, sobrecarregar ou prejudicar a estabilidade técnica da plataforma.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                4. Foro de Resolução de Conflitos
              </h3>
              <p>
                Estes Termos de Uso são regidos e interpretados em conformidade com as Leis da República Federativa do Brasil. Para dirimir quaisquer dúvidas ou litígios decorrentes do uso do site, as partes elegem exclusivamente o foro da Comarca de <strong>Manaus, Amazonas</strong>, com renúncia expressa a qualquer outro.
              </p>
            </div>
          </div>
          
        </div>
      </section>
    </>
  );
}
