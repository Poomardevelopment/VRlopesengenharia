export interface CoreService {
  id: "residencial" | "condominios" | "publica" | "materiais";
  path: string;
  name: string;
  serviceType: string;
  shortTitle: string;
  tag: string;
  description: string;
  shortDescription: string;
  items: readonly string[];
}

export const COMPANY_INFO = {
  name: "VR Lopes Engenharia",
  legalName: "VR LOPES LTDA",
  alternateNames: ["V.R. Lopes Engenharia", "VR Lopes"],
  phoneDisplay: "(92) 98114-1243",
  phoneE164: "+55-92-98114-1243",
  whatsappNumber: "5592981141243",
  email: "contato@vrlopes.com.br",
  instagramUrl: "https://www.instagram.com/vrlopes.engenharia",
  instagramHandle: "@vrlopes.engenharia",
  streetAddress: "Rua Itaqueraima, 638, Qd. D-32, Lt. 16, Novo Aleixo",
  city: "Manaus",
  state: "AM",
  postalCode: "69098-204",
  country: "BR",
  latitude: -3.0578224,
  longitude: -59.9621017,
} as const;

export const CORE_SERVICES: readonly CoreService[] = [
  {
    id: "residencial",
    path: "/atuacao/residencial",
    name: "Construção de Casas e Residências de Alto Padrão",
    shortTitle: "Residências de Alto Padrão",
    serviceType: "Construção e reforma residencial de alto padrão",
    tag: "Carro-Chefe Privado",
    description:
      "Construção de casas de alto padrão, projetos arquitetônicos, reformas residenciais e gestão completa de obras em Manaus e no Amazonas.",
    shortDescription:
      "Do projeto à entrega, com gerenciamento técnico, planejamento e rigoroso controle de qualidade executiva.",
    items: [
      "Construção de Residências de Médio e Alto Padrão",
      "Projetos Arquitetônicos e Complementares de Engenharia",
      "Gerenciamento Completo de Obras (Modalidade Turnkey)",
      "Reformas Residenciais Estruturais e Acabamento Fino",
      "Instalações Elétricas, Hidrossanitárias e Automação",
      "Impermeabilização Estrutural e Tratamento de Infiltrações",
    ],
  },
  {
    id: "condominios",
    path: "/atuacao/condominios",
    name: "Reformas e Manutenção de Condomínios",
    shortTitle: "Reformas e Condomínios",
    serviceType: "Manutenção predial e reformas condominiais",
    tag: "Gestão Patrimonial & Condomínios",
    description:
      "Manutenção predial, recuperação de fachadas, impermeabilização, laudos técnicos e reformas para condomínios em Manaus e no Amazonas.",
    shortDescription:
      "Soluções completas para áreas comuns, fachadas, impermeabilização e manutenção preventiva e corretiva.",
    items: [
      "Recuperação e Revitalização de Fachadas (NR-35)",
      "Impermeabilização e Tratamento de Infiltrações",
      "Reformas e Adequações de Áreas Comuns",
      "Manutenção Preventiva e Corretiva com ART",
      "Diagnóstico de Patologias Construtivas e Laudos",
      "Suporte Técnico e Relatórios para Assembleias",
    ],
  },
  {
    id: "publica",
    path: "/atuacao/publica",
    name: "Obras Públicas e Institucionais",
    shortTitle: "Obras Públicas & Militares",
    serviceType: "Execução e manutenção de obras públicas e institucionais",
    tag: "Governamental & Forças Armadas",
    description:
      "Execução, reforma, manutenção predial e acompanhamento técnico de obras públicas, institucionais e militares em Manaus e no Amazonas.",
    shortDescription:
      "Experiência comprovada em escolas, creches, quadras esportivas, UBS e instalações das Forças Armadas.",
    items: [
      "Escolas, Creches e Centros de Educação",
      "Unidades Básicas de Saúde (UBS) e Hospitais",
      "Obras, Reformas e Manutenção em Unidades Militares",
      "Quadras Esportivas e Complexos Comunitários",
      "Reformas e Manutenção de Prédios Públicos",
      "Pavimentação Asfáltica e Drenagem Urbana",
    ],
  },
  {
    id: "materiais",
    path: "/atuacao/materiais",
    name: "Fornecimento de Materiais e Logística",
    shortTitle: "Materiais e Logística",
    serviceType: "Fornecimento de materiais de construção e logística integrada",
    tag: "Serviços Complementares",
    description:
      "Fornecimento de materiais de construção, insumos técnicos e logística integrada para obras civis em Manaus e no interior do Amazonas.",
    shortDescription:
      "Fornecimento de insumos certificados e logística fluvial e rodoviária integrada para obras.",
    items: [
      "Fornecimento de Materiais de Construção",
      "Logística e Transporte Fluvial e Rodoviário",
      "Areia Lavada, Seixo Rolado, Cimento e Agregados",
      "Madeiras Certificadas com DOF",
      "Blocos e Tijolos Cerâmicos Estruturais",
      "Insumos para Obras Públicas e Privadas",
    ],
  },
] as const;

export function getCoreService(id: CoreService["id"]): CoreService {
  const service = CORE_SERVICES.find((item) => item.id === id);
  if (!service) {
    throw new Error(`Unknown core service: ${id}`);
  }
  return service;
}
