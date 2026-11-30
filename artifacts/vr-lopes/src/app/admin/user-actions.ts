"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth-password";
import { getReadyDb } from "@/lib/db";
import {
  type AdminRole,
  clearSecurityRateLimit,
  consumeSecurityRateLimit,
  getAdminSessionToken,
  isSameOriginRequest,
  revokeAllUserSessions,
} from "@/lib/security";
import { getCurrentAdmin, requireAdminOwner } from "./actions";

const MAX_ADMIN_MEMBERS = 10;

export type AdminMember = {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
  lastLoginAt: string | null;
};

const createMemberSchema = z.object({
  name: z
    .string({ required_error: "Informe o nome do integrante." })
    .trim()
    .min(2, "O nome deve ter pelo menos 2 caracteres.")
    .max(100, "O nome deve ter no máximo 100 caracteres."),
  email: z
    .string({ required_error: "Informe o e-mail." })
    .trim()
    .toLowerCase()
    .email("Informe um e-mail válido.")
    .max(254, "O e-mail é muito longo."),
  password: z
    .string({ required_error: "Defina uma senha." })
    .min(8, "A senha deve ter pelo menos 8 caracteres.")
    .max(128, "A senha deve ter no máximo 128 caracteres."),
  role: z.enum(["owner", "member"]).default("member"),
});

const passwordSchema = z
  .string({ required_error: "Informe a nova senha." })
  .min(8, "A senha deve ter pelo menos 8 caracteres.")
  .max(128, "A senha deve ter no máximo 128 caracteres.");

export async function getAdminUsers(): Promise<
  | { success: true; data: AdminMember[] }
  | { success: false; error: string; data: AdminMember[] }
> {
  const current = await getCurrentAdmin();
  if (!current) {
    return { success: false, error: "Sessão expirada.", data: [] };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível.", data: [] };
  }

  try {
    const result = await db.execute(
      `SELECT id, name, email, role, active, created_at, last_login_at
       FROM admin_users
       ORDER BY CASE WHEN role = 'owner' THEN 0 ELSE 1 END, id ASC`,
    );

    const members: AdminMember[] = result.rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name ?? ""),
      email: String(row.email ?? ""),
      role: row.role === "owner" ? "owner" : "member",
      active: Number(row.active) === 1,
      createdAt: String(row.created_at ?? ""),
      lastLoginAt: row.last_login_at ? String(row.last_login_at) : null,
    }));

    return { success: true, data: members };
  } catch (error) {
    console.error("Falha ao listar integrantes:", error);
    return { success: false, error: "Não foi possível carregar os integrantes.", data: [] };
  }
}

export async function createAdminUser(
  input: unknown,
): Promise<{ success: true; data: AdminMember } | { success: false; error: string }> {
  const owner = await requireAdminOwner();
  if (!owner) {
    return {
      success: false,
      error: "Apenas administradores principais podem cadastrar integrantes.",
    };
  }

  const parsed = createMemberSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Dados inválidos.",
    };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  const countResult = await db.execute(`SELECT COUNT(*) AS total FROM admin_users`);
  const total = Number(countResult.rows[0]?.total ?? 0);
  if (total >= MAX_ADMIN_MEMBERS) {
    return {
      success: false,
      error: `Limite de ${MAX_ADMIN_MEMBERS} integrantes atingido.`,
    };
  }

  const nowIso = new Date().toISOString();

  try {
    const result = await db.execute({
      sql: `INSERT INTO admin_users
            (name, email, password_hash, role, active, created_at, updated_at)
            VALUES (?, ?, ?, ?, 1, ?, ?)
            RETURNING id, name, email, role, active, created_at, last_login_at`,
      args: [
        parsed.data.name,
        parsed.data.email,
        hashPassword(parsed.data.password),
        parsed.data.role,
        nowIso,
        nowIso,
      ],
    });

    const row = result.rows[0];
    if (!row) {
      return { success: false, error: "Não foi possível cadastrar o integrante." };
    }

    revalidatePath("/admin");
    return {
      success: true,
      data: {
        id: Number(row.id),
        name: String(row.name),
        email: String(row.email),
        role: row.role === "owner" ? "owner" : "member",
        active: Number(row.active) === 1,
        createdAt: String(row.created_at),
        lastLoginAt: null,
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error ?? "");
    if (/UNIQUE constraint failed|SQLITE_CONSTRAINT_UNIQUE/i.test(message)) {
      return { success: false, error: "Já existe um integrante com este e-mail." };
    }
    console.error("Falha ao criar integrante:", error);
    return { success: false, error: "Não foi possível cadastrar o integrante." };
  }
}

export async function toggleAdminUserActive(
  userId: number,
  active: boolean,
): Promise<{ success: true } | { success: false; error: string }> {
  const owner = await requireAdminOwner();
  if (!owner) {
    return { success: false, error: "Permissão insuficiente." };
  }

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return { success: false, error: "Integrante inválido." };
  }

  if (owner.id === userId && !active) {
    return { success: false, error: "Você não pode desativar a sua própria conta." };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  try {
    const result = await db.execute({
      sql: `UPDATE admin_users
            SET active = ?, updated_at = ?
            WHERE id = ?
            RETURNING id`,
      args: [active ? 1 : 0, new Date().toISOString(), userId],
    });

    if (result.rows.length === 0) {
      return { success: false, error: "Integrante não encontrado." };
    }

    if (!active) {
      await revokeAllUserSessions(userId);
    }

    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Falha ao alterar status do integrante:", error);
    return { success: false, error: "Não foi possível atualizar o integrante." };
  }
}

export async function resetAdminUserPassword(
  userId: number,
  newPassword: string,
): Promise<{ success: true } | { success: false; error: string }> {
  const owner = await requireAdminOwner();
  if (!owner) {
    return { success: false, error: "Permissão insuficiente." };
  }

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return { success: false, error: "Integrante inválido." };
  }

  const parsed = passwordSchema.safeParse(newPassword);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Senha inválida.",
    };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  try {
    const result = await db.execute({
      sql: `UPDATE admin_users
            SET password_hash = ?, updated_at = ?
            WHERE id = ?
            RETURNING id`,
      args: [hashPassword(parsed.data), new Date().toISOString(), userId],
    });

    if (result.rows.length === 0) {
      return { success: false, error: "Integrante não encontrado." };
    }

    const currentToken = owner.id === userId ? await getAdminSessionToken() : null;
    await revokeAllUserSessions(userId, currentToken);
    return { success: true };
  } catch (error) {
    console.error("Falha ao redefinir senha do integrante:", error);
    return { success: false, error: "Não foi possível redefinir a senha." };
  }
}

export async function deleteAdminUser(
  userId: number,
): Promise<{ success: true } | { success: false; error: string }> {
  const owner = await requireAdminOwner();
  if (!owner) {
    return { success: false, error: "Permissão insuficiente." };
  }

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return { success: false, error: "Integrante inválido." };
  }

  if (owner.id === userId) {
    return { success: false, error: "Você não pode remover a sua própria conta." };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  try {
    await revokeAllUserSessions(userId);
    const result = await db.execute({
      sql: `DELETE FROM admin_users WHERE id = ? RETURNING id`,
      args: [userId],
    });

    if (result.rows.length === 0) {
      return { success: false, error: "Integrante não encontrado." };
    }

    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Falha ao remover integrante:", error);
    return { success: false, error: "Não foi possível remover o integrante." };
  }
}

export async function changeOwnPassword(
  currentPassword: string,
  newPassword: string,
): Promise<{ success: true } | { success: false; error: string }> {
  if (!(await isSameOriginRequest())) {
    return { success: false, error: "Solicitação inválida." };
  }

  const current = await getCurrentAdmin();
  if (!current) {
    return { success: false, error: "Sessão expirada." };
  }

  if (current.id === 0) {
    return {
      success: false,
      error: "No modo desenvolvimento sem login, entre com uma conta real para alterar a própria senha.",
    };
  }

  const parsed = passwordSchema.safeParse(newPassword);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Nova senha inválida.",
    };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  const rateLimit = await consumeSecurityRateLimit(
    "admin-change-password",
    String(current.id),
    5,
    15 * 60,
  );
  if (!rateLimit.allowed) {
    return {
      success: false,
      error: rateLimit.configured
        ? "Muitas tentativas. Aguarde alguns minutos e tente novamente."
        : "Não foi possível alterar a senha agora.",
    };
  }

  try {
    const result = await db.execute({
      sql: `SELECT password_hash FROM admin_users WHERE id = ? LIMIT 1`,
      args: [current.id],
    });
    const storedHash = result.rows[0]?.password_hash;
    if (typeof storedHash !== "string" || !verifyPassword(currentPassword, storedHash)) {
      return { success: false, error: "Senha atual incorreta." };
    }

    await db.execute({
      sql: `UPDATE admin_users SET password_hash = ?, updated_at = ? WHERE id = ?`,
      args: [hashPassword(parsed.data), new Date().toISOString(), current.id],
    });

    await clearSecurityRateLimit("admin-change-password", String(current.id));
    const currentToken = await getAdminSessionToken();
    await revokeAllUserSessions(current.id, currentToken);
    return { success: true };
  } catch (error) {
    console.error("Falha ao alterar própria senha:", error);
    return { success: false, error: "Não foi possível alterar a senha." };
  }
}
