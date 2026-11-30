export const PROJECT_STATUSES = [
  "Pronto para Construir",
  "Concluído",
  "Em Obras",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string[];
  style: string;
  location: string;
  terrainWidth: number;
  terrainArea: number;
  quartos: number;
  suites: number;
  garagem: number;
  pavimentos: number;
  area: number;
  description: string;
  features: string[];
  images: string[];
  youtubeUrl: string;
  tour360Url: string;
  status: ProjectStatus;
  tagDestaque?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt">;

export const EMPTY_PROJECT: ProjectInput = {
  title: "",
  slug: "",
  category: [],
  style: "",
  location: "",
  terrainWidth: 0,
  terrainArea: 0,
  quartos: 0,
  suites: 0,
  garagem: 0,
  pavimentos: 1,
  area: 0,
  description: "",
  features: [],
  images: [],
  youtubeUrl: "",
  tour360Url: "",
  status: "Concluído",
  tagDestaque: "",
};
