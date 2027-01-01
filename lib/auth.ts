import { createHash, createHmac, timingSafeEqual } from "crypto";

// Demo auth — no database wired yet. In production this becomes a DB-backed
// user lookup with bcrypt password verification and opaque DB sessions
// (see CLAUDE.md). The session cookie here is HMAC-signed and stateless.
//
// Secrets come from the environment (see .env.example):
//   SESSION_SECRET  – required in production; signs the session cookie.
//   ADMIN_EMAIL     – admin login; required in production.
//   ADMIN_PASSWORD  – admin password; required in production.
// Without both, production sign-in is switched off. The demo login below only
// ever works in local development.

const isProd = process.env.NODE_ENV === "production";

// Dev/demo fallback so local runs work with no setup. In production the app
// fails fast rather than signing sessions with a well-known default secret.
const DEV_SECRET = "agriflow-dev-demo-secret-change-in-production";

const SECRET: string = (() => {
  const fromEnv = process.env.SESSION_SECRET;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (isProd) {
    throw new Error(
      "SESSION_SECRET is required in production. Set it in the environment."
    );
  }
  return DEV_SECRET;
})();

export const SESSION_COOKIE = "agriflow_admin";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

export interface SessionUser {
  email: string;
  name: string;
  role: string;
  exp: number;
}

// Single demo admin account. Replace with a DB user table + bcrypt in prod.
export const ADMIN_USER = {
  email: process.env.ADMIN_EMAIL || (isProd ? "" : "admin@agriflow.com"),
  password: process.env.ADMIN_PASSWORD || (isProd ? "" : "AgriFlow@2026"),
  name: "Adaeze Okonkwo",
  role: "Administrator",
};

function sign(data: string): string {
  // The password is part of the key, so changing it signs everyone out.
  return createHmac("sha256", `${SECRET}:${ADMIN_USER.password}`)
    .update(data)
    .digest("base64url");
}

export function createSessionToken(): string {
  const payload = JSON.stringify({
    email: ADMIN_USER.email,
    name: ADMIN_USER.name,
    role: ADMIN_USER.role,
    exp: Date.now() + SESSION_MAX_AGE * 1000,
  });
  const body = Buffer.from(payload).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function verifySessionToken(token?: string): SessionUser | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;

  const expected = sign(body);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString()
    ) as SessionUser;
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function safeEqual(a: string, b: string): boolean {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
}

export function validateCredentials(email: string, password: string): boolean {
  if (!ADMIN_USER.email || !ADMIN_USER.password) return false;
  const emailOk = safeEqual(
    email.trim().toLowerCase(),
    ADMIN_USER.email.trim().toLowerCase()
  );
  const passwordOk = safeEqual(password, ADMIN_USER.password);
  return emailOk && passwordOk;
}
