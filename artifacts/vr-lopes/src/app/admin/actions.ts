"use server";

import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies, headers } from "next/headers";

const IS_PRODUCTION = process.env.NODE_ENV === "production";
const SESSION_COOKIE_NAME = IS_PRODUCTION
  ? "__Host-vrlopes-admin"
  : "vrlopes-admin";
const SESSION_LIFETIME_SECONDS = 60 * 60 * 12;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 5;

type LoginBucket = {
  attempts: number;
  firstAttemptAt: number;
  blockedUntil: number;
};

const loginBuckets = new Map<string, LoginBucket>();

function getAuthConfig() {
  const password = process.env.ADMIN_PASSWORD?.trim();
  const sessionSecret = process.env.ADMIN_SESSION_SECRET?.trim();

  if (!password || password.length < 12) return null;
  if (!sessionSecret || sessionSecret.length < 32) return null;

  return { password, sessionSecret };
}

function constantTimeEquals(left: string, right: string): boolean {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

function signSession(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function createSessionToken(secret: string): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_LIFETIME_SECONDS;
  const nonce = randomBytes(24).toString("base64url");
  const payload = `v1.${expiresAt}.${nonce}`;
  return `${payload}.${signSession(payload, secret)}`;
}

function verifySessionToken(token: string, secret: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== "v1") return false;

  const [version, rawExpiry, nonce, providedSignature] = parts;
  const expiresAt = Number(rawExpiry);
  if (!Number.isSafeInteger(expiresAt)) return false;
  if (expiresAt <= Math.floor(Date.now() / 1000)) return false;
  if (!nonce || !providedSignature) return false;

  const payload = `${version}.${rawExpiry}.${nonce}`;
  const expectedSignature = signSession(payload, secret);
  return constantTimeEquals(providedSignature, expectedSignature);
}

async function requestFingerprint(): Promise<string> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwardedFor || requestHeaders.get("x-real-ip") || "unknown";
  return createHash("sha256").update(ip).digest("hex");
}

function currentBucket(key: string): LoginBucket | null {
  const now = Date.now();
  const bucket = loginBuckets.get(key);

  if (!bucket) return null;
  if (bucket.blockedUntil > now) return bucket;
  if (now - bucket.firstAttemptAt >= LOGIN_WINDOW_MS) {
    loginBuckets.delete(key);
    return null;
  }

  return bucket;
}

function registerFailure(key: string): void {
  const now = Date.now();
  const existing = currentBucket(key);
  const next: LoginBucket = existing
    ? { ...existing, attempts: existing.attempts + 1 }
    : { attempts: 1, firstAttemptAt: now, blockedUntil: 0 };

  if (next.attempts >= MAX_LOGIN_ATTEMPTS) {
    next.blockedUntil = now + LOGIN_WINDOW_MS;
  }

  loginBuckets.set(key, next);

  if (loginBuckets.size > 1000) {
    for (const [bucketKey, entry] of loginBuckets) {
      if (entry.blockedUntil <= now && now - entry.firstAttemptAt >= LOGIN_WINDOW_MS) {
        loginBuckets.delete(bucketKey);
      }
    }
  }
}

async function isSameOriginRequest(): Promise<boolean> {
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

export async function login(password: string) {
  if (!(await isSameOriginRequest())) {
    return { success: false, error: "Solicitação inválida." };
  }

  if (typeof password !== "string" || password.length > 256) {
    return { success: false, error: "Credencial inválida." };
  }

  const config = getAuthConfig();
  if (!config) {
    return {
      success: false,
      error: "Acesso administrativo ainda não foi configurado.",
    };
  }

  const fingerprint = await requestFingerprint();
  const bucket = currentBucket(fingerprint);
  if (bucket?.blockedUntil && bucket.blockedUntil > Date.now()) {
    return {
      success: false,
      error: "Muitas tentativas. Aguarde 15 minutos e tente novamente.",
    };
  }

  if (!constantTimeEquals(password, config.password)) {
    registerFailure(fingerprint);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: false, error: "Senha incorreta." };
  }

  loginBuckets.delete(fingerprint);
  const cookieStore = await cookies();
  cookieStore.set(
    SESSION_COOKIE_NAME,
    createSessionToken(config.sessionSecret),
    {
      httpOnly: true,
      secure: IS_PRODUCTION,
      sameSite: "strict",
      maxAge: SESSION_LIFETIME_SECONDS,
      path: "/",
      priority: "high",
    },
  );

  return { success: true };
}

export async function logout() {
  if (!(await isSameOriginRequest())) {
    return { success: false };
  }

  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return { success: true };
}

export async function checkSession(): Promise<boolean> {
  const config = getAuthConfig();
  if (!config) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return false;

  return verifySessionToken(token, config.sessionSecret);
}

export async function verifyAdminMutation(): Promise<boolean> {
  return (await isSameOriginRequest()) && (await checkSession());
}
