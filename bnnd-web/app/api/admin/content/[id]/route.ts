import { NextResponse } from "next/server";
import { adminFromRequest } from "@/lib/admin-session";
import { getAdminFirestore } from "@/lib/admin-firestore";

export const runtime = "nodejs";
const allowedCollections = new Set(["activities", "events", "lessons", "directory"]);

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!adminFromRequest(request)) return NextResponse.json({ error: "انتهت الجلسة. سجّل الدخول مجددًا." }, { status: 401 });
  const { id } = await context.params;
  const collectionName = new URL(request.url).searchParams.get("collection") || "activities";
  if (!allowedCollections.has(collectionName) || id.length === 0 || id.length > 150 || id.includes("/")) {
    return NextResponse.json({ error: "تعذر تحديد المحتوى المطلوب." }, { status: 400 });
  }
  try {
    await getAdminFirestore().collection(collectionName).doc(id).delete();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "تعذر حذف المحتوى من Firestore." }, { status: 503 });
  }
}
