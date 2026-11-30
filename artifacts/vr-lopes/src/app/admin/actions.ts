"use server";

import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { hashPassword, verifyDummyPassword, verifyPassword } from "@/lib/auth-password";
import { getReadyDb } from "@/lib/db";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_LIFETIME_SECONDS,
  type AdminSessionUser,
  clearSecurityRateLimit,
  consumeSecurityRateLimit,
  getActiveAdminSession,
  getAdminSessionToken,
  isSameOriginRequest,
  requestFingerprint,
  revokeAdminSession,
  storeAdminSession,
} from "@/lib/security";

const IS_PRODUCTION = process.env.NODE_ENV === "production";
const LOGIN_WINDOW_SECONDS = 15 * 60;
const MAX_LOGIN_ATTEMPTS_PER_IP = 5;
const MAX_LOGIN_ATTEMPTS_PER_EMAIL = 8;

function isLocalDevAuthBypassEnabled(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    !process.env.VERCEL &&
    process.env.ADMIN_DEV_BYPASS_LOGIN?.trim() === "true"
  );
}

function getSessionSecret(): string | null {
  const sessionSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!sessionSecret || sessionSecret.length < 32) return null;
  return sessionSecret;
}

function getBootstrapConfig(): {
  name: string;
  email: string;
  password: string;
} | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD?.trim();
  const name = process.env.ADMIN_NAME?.trim() || "Administrador";

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return null;
  if (!password || password.length < 8) return null;

  return { name, email, password };
}

function constantTimeEquals(left: string, right: string): boolean {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

function signSession(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function createSessionToken(secret: string): { token: string; expiresAt: number } {
  const expiresAt =
    Math.floor(Date.now() / 1000) + ADMIN_SESSION_LIFETIME_SECONDS;
  const nonce = randomBytes(24).toString("base64url");
  const payload = `v2.${expiresAt}.${nonce}`;
  return {
    token: `${payload}.${signSession(payload, secret)}`,
    expiresAt,
  };
}

function verifySessionToken(token: string, secret: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== "v2") return false;

  const [version, rawExpiry, nonce, providedSignature] = parts;
  const expiresAt = Number(rawExpiry);
  if (!Number.isSafeInteger(expiresAt)) return false;
  if (expiresAt <= Math.floor(Date.now() / 1000)) return false;
  if (!nonce || !providedSignature) return false;

  const payload = `${version}.${rawExpiry}.${nonce}`;
  const expectedSignature = signSession(payload, secret);
  return constantTimeEquals(providedSignature, expectedSignature);
}

async function ensureBootstrapAdmin(): Promise<boolean> {
  const db = await getReadyDb();
  if (!db) return false;

  const countResult = await db.execute(`SELECT COUNT(*) AS total FROM admin_users`);
  const total = Number(countResult.rows[0]?.total ?? 0);
  if (total > 0) return true;

  const bootstrap = getBootstrapConfig();
  if (!bootstrap) return false;

  const nowIso = new Date().toISOString();
  await db.execute({
    sql: `INSERT OR IGNORE INTO admin_users
          (name, email, password_hash, role, active, created_at, updated_at)
          VALUES (?, ?, ?, 'owner', 1, ?, ?)`,
    args: [
      bootstrap.name,
      bootstrap.email,
      hashPassword(bootstrap.password),
      nowIso,
      nowIso,
    ],
  });

  return true;
}

export async function login(email: string, password: string) {
  if (!(await isSameOriginRequest())) {
    return { success: false, error: "Solicitação inválida." };
  }

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.length > 254 ||
    password.length > 256
  ) {
    return { success: false, error: "Credenciais inválidas." };
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !/^\S+@\S+\.\S+$/.test(normalizedEmail) || !password) {
    return { success: false, error: "Informe um e-mail e uma senha válidos." };
  }

  const sessionSecret = getSessionSecret();
  if (!sessionSecret) {
    return {
      success: false,
      error: "Acesso administrativo ainda não foi configurado (ADMIN_SESSION_SECRET).",
    };
  }

  let db;
  try {
    db = await getReadyDb();
  } catch (error) {
    console.error("Erro ao conectar ao Turso no login:", error);
    return {
      success: false,
      error: "O banco de dados está temporariamente indisponível.",
    };
  }

  if (!db) {
    return {
      success: false,
      error: "Banco de dados (Turso) ainda não foi configurado.",
    };
  }

  const hasUsers = await ensureBootstrapAdmin();
  if (!hasUsers) {
    return {
      success: false,
      error: "Nenhum administrador configurado. Defina ADMIN_EMAIL e ADMIN_PASSWORD no servidor.",
    };
  }

  const fingerprint = await requestFingerprint();
  const [ipRateLimit, emailRateLimit] = await Promise.all([
    consumeSecurityRateLimit(
      "admin-login-ip",
      fingerprint,
      MAX_LOGIN_ATTEMPTS_PER_IP,
      LOGIN_WINDOW_SECONDS,
    ),
    consumeSecurityRateLimit(
      "admin-login-email",
      normalizedEmail,
      MAX_LOGIN_ATTEMPTS_PER_EMAIL,
      LOGIN_WINDOW_SECONDS,
    ),
  ]);

  if (!ipRateLimit.configured || !emailRateLimit.configured) {
    return {
      success: false,
      error: "O acesso administrativo está temporariamente indisponível.",
    };
  }

  if (!ipRateLimit.allowed || !emailRateLimit.allowed) {
    const retrySeconds = Math.max(
      ipRateLimit.retryAfterSeconds,
      emailRateLimit.retryAfterSeconds,
    );
    return {
      success: false,
      error: `Muitas tentativas. Aguarde ${Math.max(
        1,
        Math.ceil(retrySeconds / 60),
      )} minutos e tente novamente.`,
    };
  }

  const result = await db.execute({
    sql: `SELECT id, name, email, password_hash, role, active
          FROM admin_users
          WHERE email = ? COLLATE NOCASE
          LIMIT 1`,
    args: [normalizedEmail],
  });

  const userRow = result.rows[0];
  let valid = false;
  if (userRow && Number(userRow.active) === 1 && typeof userRow.password_hash === "string") {
    valid = verifyPassword(password, userRow.password_hash);
  } else {
    verifyDummyPassword(password);
  }

  if (!valid || !userRow) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: false, error: "E-mail ou senha incorretos." };
  }

  const userId = Number(userRow.id);
  await Promise.all([
    clearSecurityRateLimit("admin-login-ip", fingerprint),
    clearSecurityRateLimit("admin-login-email", normalizedEmail),
  ]);

  const session = createSessionToken(sessionSecret);
  if (!(await storeAdminSession(session.token, userId, session.expiresAt))) {
    return {
      success: false,
      error: "O acesso administrativo está temporariamente indisponível.",
    };
  }

  await db.execute({
    sql: `UPDATE admin_users SET last_login_at = ? WHERE id = ?`,
    args: [new Date().toISOString(), userId],
  });

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, session.token, {
    httpOnly: true,
    secure: IS_PRODUCTION,
    sameSite: "strict",
    maxAge: ADMIN_SESSION_LIFETIME_SECONDS,
    path: "/",
    priority: "high",
  });

  return { success: true };
}

export async function logout() {
  if (!(await isSameOriginRequest())) {
    return { success: false };
  }

  const token = await getAdminSessionToken();
  if (token) await revokeAdminSession(token);

  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  return { success: true };
}

export async function getCurrentAdmin(): Promise<AdminSessionUser | null> {
  if (isLocalDevAuthBypassEnabled()) {
    return {
      id: 0,
      name: "Dev Local (Sem Login)",
      email: "dev@localhost",
      role: "owner",
    };
  }

  const sessionSecret = getSessionSecret();
  if (!sessionSecret) return null;

  const token = await getAdminSessionToken();
  if (!token) return null;

  if (!verifySessionToken(token, sessionSecret)) return null;
  return getActiveAdminSession(token);
}

export async function checkSession(): Promise<boolean> {
  return (await getCurrentAdmin()) !== null;
}

export async function verifyAdminMutation(): Promise<boolean> {
  return (await isSameOriginRequest()) && (await checkSession());
}

export async function requireAdminOwner(): Promise<AdminSessionUser | null> {
  if (!(await isSameOriginRequest())) return null;
  const user = await getCurrentAdmin();
  if (!user || user.role !== "owner") return null;
  return user;
}
