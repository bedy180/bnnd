import { NextResponse } from "next/server";
import { ADMINS } from "@/lib/admin-config";
import { createAdminSession } from "@/lib/admin-session";
import type { AdminIdentity } from "@/lib/admin-config";
import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

function equalCode(supplied: string, expected: string | undefined) {
  if (!expected) return false;
  const suppliedBuffer = Buffer.from(supplied);
  const expectedBuffer = Buffer.from(expected);
  return suppliedBuffer.length === expectedBuffer.length && timingSafeEqual(suppliedBuffer, expectedBuffer);
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { code?: unknown };
    if (typeof body.code !== "string" || body.code.length > 256) {
      return NextResponse.json({ error: "رمز الدخول غير صحيح." }, { status: 401 });
    }

    const matched = ADMINS.find((admin) => equalCode(body.code as string, process.env[admin.codeEnv]));
    if (!matched) return NextResponse.json({ error: "رمز الدخول غير صحيح." }, { status: 401 });

    const identity: AdminIdentity = { id: matched.id, name: matched.name, role: matched.role };
    return NextResponse.json({ token: createAdminSession(identity), admin: identity });
  } catch {
    return NextResponse.json({ error: "تعذر تسجيل الدخول. تحقق من إعدادات الخادم." }, { status: 500 });
  }
}
