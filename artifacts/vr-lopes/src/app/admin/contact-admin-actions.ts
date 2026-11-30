"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getReadyDb } from "@/lib/db";
import { checkSession, verifyAdminMutation } from "./actions";

import { CONTACTS_LIST_LIMIT } from "./contact-limits";

export const CONTACT_STATUSES = ["novo", "respondido", "arquivado"] as const;
export type ContactStatus = (typeof CONTACT_STATUSES)[number];

export interface AdminContactMessage {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  area: string;
  message: string;
  status: ContactStatus;
  consentAt: string;
  createdAt: string;
}

const contactStatusSchema = z.enum(CONTACT_STATUSES);

function normalizeContactStatus(value: unknown): ContactStatus {
  if (value === "respondido" || value === "arquivado") return value;
  return "novo";
}

export async function getAdminContacts(): Promise<
  | { success: true; data: AdminContactMessage[] }
  | { success: false; error: string; data: AdminContactMessage[] }
> {
  if (!(await checkSession())) {
    return { success: false, error: "Sessão expirada.", data: [] };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível.", data: [] };
  }

  try {
    const result = await db.execute(
      `SELECT id, name, company, email, phone, area, message, status, consent_at, created_at
       FROM contact_messages
       ORDER BY id DESC
       LIMIT ${CONTACTS_LIST_LIMIT}`,
    );

    const contacts: AdminContactMessage[] = result.rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name ?? ""),
      company: String(row.company ?? ""),
      email: String(row.email ?? ""),
      phone: String(row.phone ?? ""),
      area: String(row.area ?? ""),
      message: String(row.message ?? ""),
      status: normalizeContactStatus(row.status),
      consentAt: String(row.consent_at ?? ""),
      createdAt: String(row.created_at ?? ""),
    }));

    return { success: true, data: contacts };
  } catch (error) {
    console.error("Falha ao listar contatos:", error);
    return {
      success: false,
      error: "Não foi possível carregar as mensagens de contato.",
      data: [],
    };
  }
}

export async function updateContactStatus(
  id: number,
  status: ContactStatus,
): Promise<{ success: true } | { success: false; error: string }> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada ou solicitação inválida." };
  }

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, error: "Contato inválido." };
  }

  const parsed = contactStatusSchema.safeParse(status);
  if (!parsed.success) {
    return { success: false, error: "Status de contato inválido." };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  try {
    const result = await db.execute({
      sql: `UPDATE contact_messages SET status = ? WHERE id = ? RETURNING id`,
      args: [parsed.data, id],
    });
    if (result.rows.length === 0) {
      return { success: false, error: "Mensagem não encontrada. Atualize a lista." };
    }
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Falha ao atualizar status do contato:", error);
    return { success: false, error: "Não foi possível atualizar o status." };
  }
}

export async function deleteContactMessage(
  id: number,
): Promise<{ success: true } | { success: false; error: string }> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada ou solicitação inválida." };
  }

  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, error: "Contato inválido." };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  try {
    const result = await db.execute({
      sql: `DELETE FROM contact_messages WHERE id = ? RETURNING id`,
      args: [id],
    });
    if (result.rows.length === 0) {
      return { success: false, error: "Mensagem não encontrada. Atualize a lista." };
    }
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Falha ao excluir contato:", error);
    return { success: false, error: "Não foi possível excluir a mensagem." };
  }
}
