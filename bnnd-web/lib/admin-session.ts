import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import type { AdminIdentity } from "@/lib/admin-config";

const SESSION_LIFETIME_SECONDS = 8 * 60 * 60;

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("ADMIN_SESSION_SECRET is missing or too short.");
  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export function createAdminSession(admin: AdminIdentity) {
  const now = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(JSON.stringify({ ...admin, iat: now, exp: now + SESSION_LIFETIME_SECONDS })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminSession(token: string | null): AdminIdentity | null {
  if (!token) return null;
  const [payload, signature, ...extra] = token.split(".");
  if (!payload || !signature || extra.length) return null;
  try {
    const expected = Buffer.from(sign(payload), "base64url");
    const actual = Buffer.from(signature, "base64url");
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AdminIdentity & { exp?: number };
    if (!data.exp || data.exp <= Math.floor(Date.now() / 1000)) return null;
    if (!data.id || !data.name || !data.role) return null;
    return { id: data.id, name: data.name, role: data.role };
  } catch { return null; }
}

export function adminFromRequest(request: Request) {
  const authorization = request.headers.get("authorization");
  const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : null;
  return verifyAdminSession(token);
}
