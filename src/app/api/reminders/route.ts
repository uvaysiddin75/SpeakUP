import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { locales } from "@/i18n/routing";
import { isEmailConfigured } from "@/lib/mailer";
import { startReminders, stopReminders } from "@/services/reminder-service";

export const runtime = "nodejs";
export const maxDuration = 30;

const schema = z.object({ on: z.boolean(), language: z.enum(locales) });

export async function PATCH(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (!parsed.data.on) {
    await stopReminders(userId);
    return NextResponse.json({ ok: true });
  }
  if (!isEmailConfigured()) return NextResponse.json({ error: "no_mail" }, { status: 503 });
  return NextResponse.json({ ok: true, sent: await startReminders(userId, parsed.data.language) });
}
