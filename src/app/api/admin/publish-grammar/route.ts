import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { refreshContent } from "@/lib/content-cache";
import { prisma } from "@/lib/prisma";
import { GRAMMAR } from "@/data/grammar";
import { finishGrammar, publishUnit } from "@/services/publish-grammar";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || new URL(origin).host !== host) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  try {
    // One unit per request keeps every call well inside the time limit.
    const params = new URL(request.url).searchParams;
    const level = params.get("level");
    if (!level) return NextResponse.json(await finishGrammar(prisma));
    const unit = Number(params.get("unit"));
    if (!Object.hasOwn(GRAMMAR, level) || !GRAMMAR[level][unit]) {
      return NextResponse.json({ error: "Invalid" }, { status: 400 });
    }
    return NextResponse.json(await publishUnit(prisma, level, unit));
  } catch (error) {
    console.error("publish grammar failed", error);
    return NextResponse.json({ error: "Failed, it is safe to try again" }, { status: 500 });
  } finally {
    refreshContent();
  }
}
