import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/** How far the server is from the database. Shows the region only, never the address. */
export async function GET() {
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const databaseMs: number[] = [];
  for (let i = 0; i < 5; i += 1) {
    const start = performance.now();
    await prisma.$queryRaw`SELECT 1`;
    databaseMs.push(Math.round(performance.now() - start));
  }
  const databaseRegion = /[a-z]{2}-[a-z]+-\d/.exec(process.env.DATABASE_URL ?? "")?.[0] ?? null;
  return NextResponse.json({
    server: process.env.VERCEL_REGION ?? null,
    databaseRegion,
    databaseMs,
  });
}
