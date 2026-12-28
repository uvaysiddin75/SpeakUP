import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { fullNameSchema, issueCertificate } from "@/services/certificate-service";

export const runtime = "nodejs";

const schema = z.object({ subject: z.string().max(40), name: fullNameSchema });

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const code = await issueCertificate(userId, parsed.data.subject, parsed.data.name);
  return code ? NextResponse.json({ code }) : NextResponse.json({ error: "not_finished" }, { status: 409 });
}
