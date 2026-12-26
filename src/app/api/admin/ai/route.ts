import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { checkAi } from "@/lib/ai";

export const runtime = "nodejs";
export const maxDuration = 30;

/** Says whether the AI answers. Never sends the key or any part of it. */
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.isAdmin) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || new URL(origin).host !== host) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return NextResponse.json({ models: await checkAi() });
}
