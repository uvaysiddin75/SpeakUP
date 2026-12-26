import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { coverSchema, profileSchema } from "@/lib/profile";
import { saveCover, saveProfile } from "@/services/profile-service";

export const runtime = "nodejs";

const schema = z.union([z.object({ cover: coverSchema }).strict(), profileSchema]);

export async function PATCH(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return NextResponse.json({ error: "invalid", field: typeof field === "string" ? field : null }, { status: 400 });
  }
  if ("cover" in parsed.data) await saveCover(userId, parsed.data.cover);
  else await saveProfile(userId, parsed.data);
  return NextResponse.json({ ok: true });
}
