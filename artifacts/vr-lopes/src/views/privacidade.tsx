"use client";

import { PageHeader } from "@/components/page-header";
import { EyeOff, Shield } from "lucide-react";

export function PrivacidadePage() {
  return (
    <>
      <PageHeader
        title="Política de Privacidade"
        subtitle="Entenda como gerenciamos e resguardamos suas informações no ambiente virtual do nosso portal."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Política de Privacidade" }]}
        bgClass="bg-secondary"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl space-y-12">
          
          {/* Introdução */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary">Sua Privacidade é Nossa Prioridade</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Esta política aplica-se às interações e aos serviços digitais disponíveis em nosso portal. Ela descreve como tratamos os dados enviados voluntariamente desde a navegação até o contato com a empresa.
            </p>
          </div>

          {/* Destaques */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <EyeOff size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Sem Venda de Dados</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Nunca comercializamos, alugamos ou compartilhamos seus dados com terceiros para fins publicitários externos.
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Shield size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Uso limitado à finalidade</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Usamos as informações recebidas para responder à solicitação, avaliar a demanda e manter o atendimento relacionado ao contato.
              </p>
            </div>
          </div>

          {/* Tópicos */}
          <div className="border-t border-border/60 pt-10 space-y-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                1. Cookies e analytics para melhorar sua experiência
              </h3>
              <p>
                Utilizamos ferramentas de analytics e medição de audiência (como Google Analytics e Meta Pixel, quando ativos no portal), além de cookies técnicos essenciais ao funcionamento do site. Esses recursos nos ajudam a entender como os visitantes navegam pelas páginas, identificar conteúdos mais relevantes e aprimorar continuamente a experiência do usuário, sem comercializar dados pessoais.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                2. Período de Retenção de Dados
              </h3>
              <p>
                Os dados de propostas comerciais e contatos em geral são mantidos pelo período necessário para a prestação do serviço solicitado. Os dados submetidos ao Banco de Talentos ficam arquivados com segurança por até 12 meses, sendo eliminados permanentemente ao fim do ciclo caso não ocorra uma contratação ativa.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                3. Links para Portais e Aplicativos de Terceiros
              </h3>
              <p>
                Nosso site pode conter links para redes sociais, ferramentas de mapas e canais externos (como o WhatsApp). Recomendamos que você leia as respectivas políticas de privacidade desses canais externos, visto que não possuímos ingerência sobre o tratamento de dados realizado fora do nosso domínio.
              </p>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                4. Alterações desta Política
              </h3>
              <p>
                Esta Política de Privacidade poderá passar por atualizações periódicas para se adequar a novas exigências regulatórias ou melhorias técnicas. Recomendamos a visita periódica a esta página.
              </p>
            </div>
          </div>
          
        </div>
      </section>
    </>
  );
}
