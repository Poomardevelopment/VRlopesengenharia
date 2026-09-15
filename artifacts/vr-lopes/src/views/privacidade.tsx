"use client";

import { PageHeader } from "@/components/page-header";
import { Lock, EyeOff, Shield } from "lucide-react";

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
              Esta política aplica-se a todas as interações e serviços digitais em nosso portal. Ela descreve as medidas de segurança adotadas para o tratamento de seus dados desde a navegação até o envio voluntário de dados cadastrais.
            </p>
          </div>

          {/* Destaques */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-sm space-y-4 group hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Lock size={24} />
              </div>
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Criptografia SSL</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Toda a comunicação e tráfego de dados entre seu navegador e nossos servidores são protegidos por criptografia SSL/HTTPS.
              </p>
            </div>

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
              <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg">Acesso Restrito</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Somente profissionais autorizados das áreas comercial, RH e engenharia têm acesso aos formulários submetidos.
              </p>
            </div>
          </div>

          {/* Tópicos */}
          <div className="border-t border-border/60 pt-10 space-y-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-secondary dark:text-foreground mb-2">
                1. Uso de Cookies e Métricas
              </h3>
              <p>
                Cookies são pequenos arquivos salvos no seu dispositivo para otimizar e agilizar a navegação. Utilizamos apenas cookies analíticos internos (como o Google Analytics) para entender o tráfego do site, número de visitantes e páginas mais acessadas de forma inteiramente anônima. Você pode desabilitar o uso de cookies nas configurações do seu navegador a qualquer momento.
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
