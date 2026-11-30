import "server-only";

import { createHash } from "node:crypto";
import { cookies, headers } from "next/headers";
import { getReadyDb } from "@/lib/db";

const IS_PRODUCTION = process.env.NODE_ENV === "production";

export const ADMIN_SESSION_LIFETIME_SECONDS = 60 * 60 * 8;
export const ADMIN_SESSION_IDLE_SECONDS = 60 * 60 * 2;
export const ADMIN_COOKIE_NAME = IS_PRODUCTION
  ? "__Host-vrlopes-admin"
  : "vrlopes-admin";

const SESSION_TOUCH_INTERVAL_MS = 5 * 60 * 1000;

export type AdminRole = "owner" | "member";

export type AdminSessionUser = {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
};

type RateLimitResult = {
  configured: boolean;
  allowed: boolean;
  retryAfterSeconds: number;
};

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function sessionHash(token: string): string {
  return sha256(token);
}

export async function requestFingerprint(): Promise<string> {
  const requestHeaders = await headers();
  // Cada plataforma sobrescreve só os próprios cabeçalhos; os demais podem ser
  // forjados pelo visitante para escapar do limite por IP.
  const trustedHeaders = process.env.VERCEL
    ? ["x-vercel-forwarded-for", "x-real-ip"]
    : ["cf-connecting-ip", "x-real-ip", "x-forwarded-for"];
  const ip = trustedHeaders
    .map((name) => requestHeaders.get(name)?.split(",")[0]?.trim())
    .find(Boolean);

  if (ip) {
    return sha256(ip.toLowerCase());
  }

  const userAgent = requestHeaders.get("user-agent")?.trim().slice(0, 200) || "anonymous";
  return sha256(`unknown:${userAgent}`);
}

export async function isSameOriginRequest(): Promise<boolean> {
  const requestHeaders = await headers();
  const fetchSite = requestHeaders.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return false;

  const origin = requestHeaders.get("origin");
  const host =
    requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    requestHeaders.get("host");

  if (!origin || !host) return !IS_PRODUCTION;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function consumeSecurityRateLimit(
  scope: string,
  key: string,
  maxAttempts: number,
  windowSeconds: number,
): Promise<RateLimitResult> {
  let db;
  try {
    db = await getReadyDb();
  } catch (error) {
    console.error("Falha ao inicializar banco para rate limit:", error);
    return { configured: false, allowed: false, retryAfterSeconds: 0 };
  }

  if (!db) {
    return { configured: false, allowed: false, retryAfterSeconds: 0 };
  }

  const keyHash = sha256(key);
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const windowMs = windowSeconds * 1000;

  let tx;
  try {
    tx = await db.transaction("write");
    const existing = await tx.execute({
      sql: `SELECT attempts, first_attempt_at, blocked_until
            FROM security_rate_limits
            WHERE scope = ? AND key_hash = ?`,
      args: [scope, keyHash],
    });

    const row = existing.rows[0];
    if (!row) {
      const nextBlocked =
        1 >= maxAttempts ? new Date(nowMs + windowMs).toISOString() : null;
      await tx.execute({
        sql: `INSERT INTO security_rate_limits
              (scope, key_hash, attempts, first_attempt_at, blocked_until, updated_at)
              VALUES (?, ?, 1, ?, ?, ?)`,
        args: [scope, keyHash, nowIso, nextBlocked, nowIso],
      });
      await tx.commit();
      return { configured: true, allowed: true, retryAfterSeconds: 0 };
    }

    const attempts = Number(row.attempts ?? 0);
    const firstAttemptMs = Date.parse(String(row.first_attempt_at ?? ""));
    const blockedUntilMs = row.blocked_until
      ? Date.parse(String(row.blocked_until))
      : NaN;

    if (Number.isFinite(blockedUntilMs) && blockedUntilMs > nowMs) {
      await tx.commit();
      return {
        configured: true,
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((blockedUntilMs - nowMs) / 1000)),
      };
    }

    const windowExpired =
      !Number.isFinite(firstAttemptMs) || firstAttemptMs <= nowMs - windowMs;
    const blockExpired = Number.isFinite(blockedUntilMs) && blockedUntilMs <= nowMs;

    if (windowExpired || blockExpired) {
      const nextBlocked =
        1 >= maxAttempts ? new Date(nowMs + windowMs).toISOString() : null;
      await tx.execute({
        sql: `UPDATE security_rate_limits
              SET attempts = 1, first_attempt_at = ?, blocked_until = ?, updated_at = ?
              WHERE scope = ? AND key_hash = ?`,
        args: [nowIso, nextBlocked, nowIso, scope, keyHash],
      });
      await tx.commit();
      return { configured: true, allowed: true, retryAfterSeconds: 0 };
    }

    if (attempts >= maxAttempts) {
      const nextBlocked = new Date(nowMs + windowMs).toISOString();
      await tx.execute({
        sql: `UPDATE security_rate_limits
              SET blocked_until = ?, updated_at = ?
              WHERE scope = ? AND key_hash = ?`,
        args: [nextBlocked, nowIso, scope, keyHash],
      });
      await tx.commit();
      return {
        configured: true,
        allowed: false,
        retryAfterSeconds: windowSeconds,
      };
    }

    const nextAttempts = attempts + 1;
    const nextBlocked =
      nextAttempts >= maxAttempts ? new Date(nowMs + windowMs).toISOString() : null;

    await tx.execute({
      sql: `UPDATE security_rate_limits
            SET attempts = ?, blocked_until = ?, updated_at = ?
            WHERE scope = ? AND key_hash = ?`,
      args: [nextAttempts, nextBlocked, nowIso, scope, keyHash],
    });
    await tx.commit();
    return { configured: true, allowed: true, retryAfterSeconds: 0 };
  } catch (error) {
    console.error("Falha no rate limit de segurança:", error);
    return { configured: false, allowed: false, retryAfterSeconds: 0 };
  } finally {
    tx?.close();
  }
}

export async function clearSecurityRateLimit(scope: string, key: string): Promise<boolean> {
  try {
    const db = await getReadyDb();
    if (!db) return false;
    await db.execute({
      sql: `DELETE FROM security_rate_limits WHERE scope = ? AND key_hash = ?`,
      args: [scope, sha256(key)],
    });
    return true;
  } catch (error) {
    console.error("Falha ao limpar rate limit de segurança:", error);
    return false;
  }
}

export async function purgeExpiredSecurityRecords(): Promise<void> {
  try {
    const db = await getReadyDb();
    if (!db) return;

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const nowIso = new Date().toISOString();

    await db.batch(
      [
        {
          sql: `DELETE FROM admin_sessions
                WHERE expires_at < ? OR (revoked_at IS NOT NULL AND revoked_at < ?)`,
          args: [sevenDaysAgo, sevenDaysAgo],
        },
        {
          sql: `DELETE FROM security_rate_limits
                WHERE updated_at < ? AND (blocked_until IS NULL OR blocked_until < ?)`,
          args: [oneDayAgo, nowIso],
        },
      ],
      "write",
    );
  } catch {
    // Opportunistic cleanup should never break requests.
  }
}

export async function storeAdminSession(
  token: string,
  userId: number,
  expiresAt: number,
): Promise<boolean> {
  try {
    const db = await getReadyDb();
    if (!db) return false;

    const nowIso = new Date().toISOString();
    await db.execute({
      sql: `INSERT INTO admin_sessions (session_hash, user_id, created_at, expires_at, last_seen_at)
            VALUES (?, ?, ?, ?, ?)`,
      args: [sessionHash(token), userId, nowIso, new Date(expiresAt * 1000).toISOString(), nowIso],
    });

    void purgeExpiredSecurityRecords();
    return true;
  } catch (error) {
    console.error("Falha ao registrar sessão administrativa:", error);
    return false;
  }
}

export async function revokeAdminSession(token: string): Promise<boolean> {
  try {
    const db = await getReadyDb();
    if (!db) return false;

    await db.execute({
      sql: `UPDATE admin_sessions
            SET revoked_at = ?
            WHERE session_hash = ? AND revoked_at IS NULL`,
      args: [new Date().toISOString(), sessionHash(token)],
    });
    return true;
  } catch (error) {
    console.error("Falha ao revogar sessão administrativa:", error);
    return false;
  }
}

export async function revokeAllUserSessions(
  userId: number,
  exceptToken?: string | null,
): Promise<boolean> {
  try {
    const db = await getReadyDb();
    if (!db) return false;

    if (exceptToken) {
      await db.execute({
        sql: `UPDATE admin_sessions
              SET revoked_at = ?
              WHERE user_id = ? AND revoked_at IS NULL AND session_hash <> ?`,
        args: [new Date().toISOString(), userId, sessionHash(exceptToken)],
      });
    } else {
      await db.execute({
        sql: `UPDATE admin_sessions
              SET revoked_at = ?
              WHERE user_id = ? AND revoked_at IS NULL`,
        args: [new Date().toISOString(), userId],
      });
    }

    return true;
  } catch (error) {
    console.error("Falha ao revogar sessões do integrante:", error);
    return false;
  }
}

export async function getActiveAdminSession(
  token: string,
): Promise<AdminSessionUser | null> {
  try {
    const db = await getReadyDb();
    if (!db) return null;

    const result = await db.execute({
      sql: `SELECT
              s.expires_at,
              s.last_seen_at,
              u.id AS user_id,
              u.name,
              u.email,
              u.role
            FROM admin_sessions s
            INNER JOIN admin_users u ON u.id = s.user_id
            WHERE s.session_hash = ?
              AND s.revoked_at IS NULL
              AND u.active = 1
            LIMIT 1`,
      args: [sessionHash(token)],
    });

    const row = result.rows[0];
    if (!row) return null;

    const now = Date.now();
    const expiresAt = Date.parse(String(row.expires_at ?? ""));
    if (!Number.isFinite(expiresAt) || expiresAt <= now) return null;

    const lastSeenAt = row.last_seen_at ? Date.parse(String(row.last_seen_at)) : NaN;
    if (Number.isFinite(lastSeenAt)) {
      if (now - lastSeenAt > ADMIN_SESSION_IDLE_SECONDS * 1000) {
        await revokeAdminSession(token);
        return null;
      }

      if (now - lastSeenAt >= SESSION_TOUCH_INTERVAL_MS) {
        await db.execute({
          sql: `UPDATE admin_sessions
                SET last_seen_at = ?
                WHERE session_hash = ? AND revoked_at IS NULL`,
          args: [new Date(now).toISOString(), sessionHash(token)],
        });
      }
    } else {
      await db.execute({
        sql: `UPDATE admin_sessions
              SET last_seen_at = ?
              WHERE session_hash = ? AND revoked_at IS NULL`,
        args: [new Date(now).toISOString(), sessionHash(token)],
      });
    }

    const role: AdminRole = row.role === "owner" ? "owner" : "member";
    return {
      id: Number(row.user_id),
      name: String(row.name),
      email: String(row.email),
      role,
    };
  } catch (error) {
    console.error("Falha ao verificar sessão administrativa:", error);
    return null;
  }
}

export async function getAdminSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value || null;
}
