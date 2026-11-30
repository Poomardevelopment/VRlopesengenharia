"use server";

import { revalidatePath } from "next/cache";
import type { Project } from "@/data/project";
import {
  insertProject,
  readProjects,
  removeProject,
  replaceProject,
} from "@/lib/projects";
import { projectInputSchema } from "@/lib/project-validation";
import { checkSession, verifyAdminMutation } from "./actions";

type ProjectListResult =
  | { success: true; data: Project[] }
  | { success: false; error: string; data: Project[] };

type ProjectMutationResult =
  | { success: true; data?: Project }
  | { success: false; error: string };

function mutationError(error: unknown): string {
  if (!(error instanceof Error)) return "Erro interno no servidor.";

  switch (error.message) {
    case "DATABASE_NOT_CONFIGURED":
      return "Banco de dados ainda não foi configurado.";
    case "DUPLICATE_SLUG":
      return "Já existe um projeto com esse slug.";
    case "PROJECT_NOT_FOUND":
      return "Projeto não encontrado. Atualize a página e tente novamente.";
    default:
      return "Não foi possível concluir a operação.";
  }
}

function revalidateProjectPages() {
  revalidatePath("/");
  revalidatePath("/projetos");
  revalidatePath("/projetos/[slug]", "page");
  revalidatePath("/admin");
}

export async function getAdminProjects(): Promise<ProjectListResult> {
  if (!(await checkSession())) {
    return { success: false, error: "Sessão expirada.", data: [] };
  }

  try {
    const projects = await readProjects();
    if (projects === null) {
      return {
        success: false,
        error: "Banco de dados ainda não foi configurado.",
        data: [],
      };
    }

    return { success: true, data: projects };
  } catch {
    return { success: false, error: "Não foi possível carregar os projetos.", data: [] };
  }
}

export async function createProject(input: unknown): Promise<ProjectMutationResult> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada ou solicitação inválida." };
  }

  const parsed = projectInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "Dados inválidos." };
  }

  try {
    const project = await insertProject(parsed.data);
    revalidateProjectPages();
    return { success: true, data: project };
  } catch (error) {
    return { success: false, error: mutationError(error) };
  }
}

export async function updateProject(
  id: number,
  input: unknown,
): Promise<ProjectMutationResult> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada ou solicitação inválida." };
  }

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, error: "Identificador de projeto inválido." };
  }

  const parsed = projectInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "Dados inválidos." };
  }

  try {
    const project = await replaceProject(id, parsed.data);
    revalidateProjectPages();
    return { success: true, data: project };
  } catch (error) {
    return { success: false, error: mutationError(error) };
  }
}

export async function deleteProject(id: number): Promise<ProjectMutationResult> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada ou solicitação inválida." };
  }

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, error: "Identificador de projeto inválido." };
  }

  try {
    await removeProject(id);
    revalidateProjectPages();
    return { success: true };
  } catch (error) {
    return { success: false, error: mutationError(error) };
  }
}
