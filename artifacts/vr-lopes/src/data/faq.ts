export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    category: "Orçamentos & Custos",
    question: "Quanto custa um projeto ou a execução de uma obra?",
    answer:
      "O valor depende das características de cada empreendimento, como área construída, padrão de acabamento, complexidade dos projetos, localização e serviços necessários. Por isso, realizamos uma análise técnica personalizada para desenvolver um orçamento adequado a cada cliente.",
  },
  {
    category: "Prazos & Gestão",
    question: "Quanto tempo demora a execução de um empreendimento?",
    answer:
      "O prazo varia conforme o porte e a complexidade da obra. Após a definição do escopo, elaboramos o planejamento e o cronograma detalhado dos serviços, permitindo que você acompanhe todas as principais etapas da execução.",
  },
  {
    category: "Região & Logística",
    question: "Vocês atendem outros estados além do Amazonas?",
    answer:
      "Nossa atuação é concentrada no Amazonas, mas avaliamos demandas em outros estados conforme o porte, localização e características do empreendimento.",
  },
  {
    category: "Pagamento & Contratação",
    question: "Vocês realizam ou facilitam financiamentos?",
    answer:
      "Não atuamos como instituição financeira. Entretanto, fornecemos todos os documentos técnicos, projetos, memoriais, orçamentos e ART necessários para processos de financiamento bancário junto à instituição de sua escolha.",
  },
  {
    category: "Orçamentos & Custos",
    question: "Como funciona o processo de elaboração do orçamento?",
    answer:
      "Inicialmente, nossa equipe realiza o levantamento das suas necessidades e, quando necessário, uma visita técnica ao local. A partir das informações coletadas, projetos e especificações, avaliamos materiais, mão de obra, equipamentos, logística e prazo de execução para elaboração da proposta comercial.",
  },
  {
    category: "Prazos & Gestão",
    question: "Qual o prazo médio para envio de uma proposta?",
    answer:
      "Após a realização da visita técnica e o recebimento das informações necessárias, buscamos encaminhar a proposta comercial em até 48 horas, exceto para obras ou serviços de maior complexidade que exijam levantamentos, projetos ou estudos complementares.",
  },
  {
    category: "Garantias & Normas",
    question: "Vocês oferecem garantia após a entrega das chaves ou conclusão dos serviços?",
    answer:
      "Sim. Oferecemos garantia para os serviços executados de acordo com a natureza de cada intervenção, condições contratuais, orientações de uso e manutenção e legislação aplicável. Nossa equipe também permanece disponível para suporte técnico durante o período de pós-entrega.",
  },
  {
    category: "Garantias & Normas",
    question: "Como é garantida a segurança do trabalho nos canteiros de obras?",
    answer:
      "A segurança faz parte do planejamento de todas as nossas obras. Fornecemos os Equipamentos de Proteção Individual (EPIs) e Coletiva (EPCs) necessários e contamos com equipe qualificada para orientar e dar suporte aos colaboradores, observando rigorosamente as normas regulamentadoras aplicáveis a cada serviço.",
  },
  {
    category: "Orçamentos & Custos",
    question: "É realizada visita técnica?",
    answer:
      "Sim. Antes do início dos serviços, nossa equipe realiza visita técnica para avaliar as condições do local, levantar informações e definir a melhor solução de engenharia. Durante a execução, também realizamos visitas e acompanhamentos técnicos contínuos para controle de qualidade.",
  },
  {
    category: "Orçamentos & Custos",
    question: "A visita técnica é gratuita ou possui custo?",
    answer:
      "A visita técnica inicial é realizada para levantamento e elaboração da proposta. Quando houver necessidade de ensaios laboratoriais, testes especiais ou equipamentos específicos, poderá haver cobrança pelo serviço técnico. Caso a execução seja posteriormente contratada conosco, o valor previamente acordado desse serviço poderá ser abatido do contrato.",
  },
  {
    category: "Pagamento & Contratação",
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Trabalhamos com flexibilidade e transparência para atender pessoas físicas, empresas e órgãos públicos. Aceitamos pagamentos via PIX, transferência bancária, cartão, além de medições parceladas por etapas concluídas do cronograma físico-financeiro da obra.",
  },
];
