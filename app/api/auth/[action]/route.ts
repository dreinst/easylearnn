import { NextResponse } from "next/server";
import { DataError, login, register } from "@/lib/data";
import { endSession, startSession } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if (action === "logout") {
    await endSession();
    return NextResponse.json({ ok: true });
  }
  if (action !== "login" && action !== "register") return NextResponse.json({ error: "Rute tidak ada" }, { status: 404 });
  const body = await req.json().catch(() => ({}));
  try {
    const user = await (action === "login" ? login(body) : register(body));
    await startSession(user.id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: e instanceof DataError ? e.status : 500 });
  }
}
