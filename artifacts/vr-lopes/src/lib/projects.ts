import "server-only";

import type { Project, ProjectInput } from "@/data/project";
import { getSupabaseServerClient } from "@/lib/supabase-server";

type ProjectRow = {
  id: number;
  title: string;
  slug: string;
  categories: string[] | null;
  style: string;
  location: string;
  terrain_width: number;
  terrain_area: number;
  bedrooms: number;
  suites: number;
  parking_spaces: number;
  floors: number;
  built_area: number;
  description: string;
  features: string[] | null;
  images: string[] | null;
  status: Project["status"];
  featured_label: string | null;
};

function fromRow(row: ProjectRow): Project {
  return {
    id: Number(row.id),
    title: row.title,
    slug: row.slug,
    category: row.categories ?? [],
    style: row.style,
    location: row.location,
    terrainWidth: Number(row.terrain_width),
    terrainArea: Number(row.terrain_area),
    quartos: Number(row.bedrooms),
    suites: Number(row.suites),
    garagem: Number(row.parking_spaces),
    pavimentos: Number(row.floors),
    area: Number(row.built_area),
    description: row.description,
    features: row.features ?? [],
    images: row.images ?? [],
    status: row.status,
    tagDestaque: row.featured_label ?? "",
  };
}

function toRow(project: ProjectInput) {
  return {
    title: project.title,
    slug: project.slug,
    categories: project.category,
    style: project.style,
    location: project.location,
    terrain_width: project.terrainWidth,
    terrain_area: project.terrainArea,
    bedrooms: project.quartos,
    suites: project.suites,
    parking_spaces: project.garagem,
    floors: project.pavimentos,
    built_area: project.area,
    description: project.description,
    features: project.features,
    images: project.images,
    status: project.status,
    featured_label: project.tagDestaque || null,
    updated_at: new Date().toISOString(),
  };
}

export async function readProjects(): Promise<Project[] | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("Falha ao carregar projetos:", error.code);
    throw new Error("Não foi possível carregar os projetos.");
  }

  return (data as ProjectRow[]).map(fromRow);
}

export async function insertProject(project: ProjectInput): Promise<Project> {
  const supabase = getSupabaseServerClient();
  if (!supabase) throw new Error("DATABASE_NOT_CONFIGURED");

  const { data, error } = await supabase
    .from("projects")
    .insert(toRow(project))
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") throw new Error("DUPLICATE_SLUG");
    console.error("Falha ao criar projeto:", error.code);
    throw new Error("PROJECT_CREATE_FAILED");
  }

  return fromRow(data as ProjectRow);
}

export async function replaceProject(id: number, project: ProjectInput): Promise<Project> {
  const supabase = getSupabaseServerClient();
  if (!supabase) throw new Error("DATABASE_NOT_CONFIGURED");

  const { data, error } = await supabase
    .from("projects")
    .update(toRow(project))
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") throw new Error("DUPLICATE_SLUG");
    if (error.code === "PGRST116") throw new Error("PROJECT_NOT_FOUND");
    console.error("Falha ao atualizar projeto:", error.code);
    throw new Error("PROJECT_UPDATE_FAILED");
  }

  return fromRow(data as ProjectRow);
}

export async function removeProject(id: number): Promise<void> {
  const supabase = getSupabaseServerClient();
  if (!supabase) throw new Error("DATABASE_NOT_CONFIGURED");

  const { error, count } = await supabase
    .from("projects")
    .delete({ count: "exact" })
    .eq("id", id);

  if (error) {
    console.error("Falha ao excluir projeto:", error.code);
    throw new Error("PROJECT_DELETE_FAILED");
  }

  if (count === 0) throw new Error("PROJECT_NOT_FOUND");
}
