import { createHmac, timingSafeEqual } from "crypto";

// Demo auth — no database wired yet. In production this becomes a DB-backed
// user lookup with bcrypt password verification and opaque DB sessions
// (see CLAUDE.md). The session cookie here is HMAC-signed and stateless.

const SECRET =
  process.env.SESSION_SECRET ?? "agriflow-dev-demo-secret-change-in-production";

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
  email: "admin@agriflow.com",
  password: "AgriFlow@2026",
  name: "Adaeze Okonkwo",
  role: "Administrator",
};

function sign(data: string): string {
  return createHmac("sha256", SECRET).update(data).digest("base64url");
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

export function validateCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === ADMIN_USER.email && password === ADMIN_USER.password
  );
}
