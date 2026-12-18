import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminFromRequest } from "@/lib/admin-session";
import { getAdminFirestore } from "@/lib/admin-firestore";

export const runtime = "nodejs";

const allowedCollections = new Set(["activities", "events", "lessons", "directory"]);
const stringLimits: Record<string, number> = {
  title: 160, name: 120, description: 3000, category: 80, status: 40,
  location: 200, date: 40, subject: 120, phone: 40, email: 180, address: 300, externalUrl: 1000,
};

function safeContent(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const output: Record<string, string> = {};
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(stringLimits, key) || typeof value !== "string" || value.length > stringLimits[key]) return null;
    const trimmed = value.trim();
    if (trimmed) output[key] = trimmed;
  }
  if (!output.title && !output.name) return null;
  if (output.externalUrl && !/^https:\/\//i.test(output.externalUrl)) return null;
  return output;
}

export async function GET(request: Request) {
  if (!adminFromRequest(request)) return NextResponse.json({ error: "انتهت الجلسة. سجّل الدخول مجددًا." }, { status: 401 });
  const collectionName = new URL(request.url).searchParams.get("collection") || "activities";
  if (!allowedCollections.has(collectionName)) return NextResponse.json({ error: "نوع المحتوى غير صالح." }, { status: 400 });
  try {
    const snapshot = await getAdminFirestore().collection(collectionName).limit(100).get();
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ error: "تعذر الاتصال بقاعدة بيانات الجمعية. تحقق من بيانات اعتماد Firebase Admin." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const admin = adminFromRequest(request);
  if (!admin) return NextResponse.json({ error: "انتهت الجلسة. سجّل الدخول مجددًا." }, { status: 401 });
  try {
    const body = await request.json() as { collection?: unknown; content?: unknown };
    if (typeof body.collection !== "string" || !allowedCollections.has(body.collection)) {
      return NextResponse.json({ error: "نوع المحتوى غير صالح." }, { status: 400 });
    }
    const content = safeContent(body.content);
    if (!content) return NextResponse.json({ error: "راجع الحقول والروابط ثم حاول مجددًا." }, { status: 400 });
    const reference = await getAdminFirestore().collection(body.collection).add({
      ...content,
      createdBy: admin.name,
      createdAt: FieldValue.serverTimestamp(),
    });
    return NextResponse.json({ id: reference.id, createdBy: admin.name }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "تعذر حفظ المحتوى في Firestore." }, { status: 503 });
  }
}
