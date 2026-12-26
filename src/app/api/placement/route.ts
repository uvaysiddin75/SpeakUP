import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { gradePlacement, savePlacement } from "@/services/placement-service";

const schema = z.object({
  seed: z.string().min(1).max(40),
  answers: z.array(z.array(z.number().int().min(0).max(3).nullable()).max(10)).max(6),
});

/** Takes all answers so far and returns the next questions or the result. */
export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const step = gradePlacement(parsed.data.seed, parsed.data.answers);
  if (step.done) await savePlacement(userId, step);
  return NextResponse.json(step);
}
