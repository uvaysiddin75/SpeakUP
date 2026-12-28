import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { nameSchema } from "@/lib/league";
import { hideMember, updateMember } from "@/services/league-service";

export const runtime = "nodejs";

const schema = z.object({ name: nameSchema.optional(), joined: z.boolean().optional() });

/** The learner's own name in the rating, and whether they take part. */
export async function PATCH(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  await updateMember(userId, parsed.data);
  return NextResponse.json({ ok: true });
}

/** The admin hides a person from the open rating. */
export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.isAdmin) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const id = new URL(request.url).searchParams.get("id") ?? "";
  return (await hideMember(id))
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Not found" }, { status: 404 });
}
