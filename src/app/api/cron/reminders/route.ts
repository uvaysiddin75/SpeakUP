import { NextResponse } from "next/server";
import { isEmailConfigured } from "@/lib/mailer";
import { sendReminders } from "@/services/reminder-service";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * Vercel calls this once a day between 14:00 and 14:59 UTC, 19:00 to 19:59 in Tashkent (vercel.json).
 * With CRON_SECRET set, only Vercel can call it. Without it a stranger could at most start
 * the same evening letters inside the same hours: each person gets one letter a day anyway.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const allowed = secret
    ? request.headers.get("authorization") === `Bearer ${secret}`
    : request.headers.get("user-agent")?.startsWith("vercel-cron/");
  if (!allowed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const hour = new Date().getUTCHours();
  if (!process.env.REMINDERS_ANY_HOUR && (hour < 14 || hour > 15)) return NextResponse.json({ skipped: "hour" });
  if (!isEmailConfigured()) return NextResponse.json({ skipped: "mail" });
  return NextResponse.json(await sendReminders());
}
