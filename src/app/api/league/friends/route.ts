import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { codeSchema } from "@/lib/league";
import { acceptInvite, removeFriend } from "@/services/league-service";

export const runtime = "nodejs";

const schema = z.object({ code: codeSchema });

/** Accepts an invitation: both people become friends. */
export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "gone" }, { status: 400 });
  const result = await acceptInvite(userId, parsed.data.code);
  return result === "ok" ? NextResponse.json({ ok: true }) : NextResponse.json({ error: result }, { status: 409 });
}

export async function DELETE(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id") ?? "";
  return (await removeFriend(userId, id))
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Not found" }, { status: 404 });
}
