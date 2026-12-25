import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { refreshContent } from "@/lib/content-cache";
import { prisma } from "@/lib/prisma";
import { publishTexts } from "@/services/publish-texts";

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
    return NextResponse.json(await publishTexts(prisma));
  } catch (error) {
    console.error("publish texts failed", error);
    return NextResponse.json({ error: "Failed, it is safe to try again" }, { status: 500 });
  } finally {
    refreshContent();
  }
}
