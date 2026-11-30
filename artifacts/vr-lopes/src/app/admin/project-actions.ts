"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { PROJECT_STATUSES, type Project, type ProjectStatus } from "@/data/project";
import {
  insertProject,
  readProjectById,
  readProjects,
  removeProject,
  replaceProject,
  updateProjectStatusRow,
} from "@/lib/projects";
import { projectInputSchema } from "@/lib/project-validation";
import { checkSession, verifyAdminMutation } from "./actions";

const statusSchema = z.enum(PROJECT_STATUSES);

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
    if (error instanceof Error && error.message === "DUPLICATE_SLUG") {
      try {
        const uniqueSuffix = Date.now().toString(36).slice(-4);
        const fallbackSlug = `${parsed.data.slug.slice(0, 174)}-${uniqueSuffix}`;
        const project = await insertProject({
          ...parsed.data,
          slug: fallbackSlug,
        });
        revalidateProjectPages();
        return { success: true, data: project };
      } catch (retryError) {
        return { success: false, error: mutationError(retryError) };
      }
    }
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

export async function updateProjectStatus(
  id: number,
  status: ProjectStatus,
): Promise<ProjectMutationResult> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada ou solicitação inválida." };
  }

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, error: "Identificador de projeto inválido." };
  }

  const parsedStatus = statusSchema.safeParse(status);
  if (!parsedStatus.success) {
    return { success: false, error: "Status inválido." };
  }

  try {
    const project = await updateProjectStatusRow(id, parsedStatus.data);
    revalidateProjectPages();
    return { success: true, data: project };
  } catch (error) {
    return { success: false, error: mutationError(error) };
  }
}

export async function duplicateProject(id: number): Promise<ProjectMutationResult> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada ou solicitação inválida." };
  }

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, error: "Identificador de projeto inválido." };
  }

  try {
    const source = await readProjectById(id);
    if (!source) {
      return {
        success: false,
        error: "Projeto não encontrado. Atualize a lista e tente novamente.",
      };
    }

    const suffix = Date.now().toString(36).slice(-4);
    const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = source;
    const copyTitle = `${source.title.slice(0, 150)} (Cópia)`;
    const copySlug = `${source.slug.slice(0, 170)}-${suffix}`;

    const created = await insertProject({
      ...rest,
      title: copyTitle,
      slug: copySlug,
    });
    revalidateProjectPages();
    return { success: true, data: created };
  } catch (error) {
    return { success: false, error: mutationError(error) };
  }
}
