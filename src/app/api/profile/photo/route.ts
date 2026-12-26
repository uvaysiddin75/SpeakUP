import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { PHOTO_LIMIT } from "@/lib/profile";
import { pictureType, readPhoto, removePhoto, savePhoto } from "@/services/profile-service";

export const runtime = "nodejs";

const kindSchema = z.enum(["avatar", "cover"]);

async function prepare(request: Request) {
  const session = await auth();
  const kind = kindSchema.safeParse(new URL(request.url).searchParams.get("kind"));
  return { userId: session?.user?.id, kind: kind.success ? kind.data : null };
}

/** Everyone gets only their own picture. */
export async function GET(request: Request) {
  const { userId, kind } = await prepare(request);
  const bytes = userId && kind ? await readPhoto(userId, kind) : null;
  const type = bytes ? pictureType(bytes) : null;
  if (!bytes || !type) return new NextResponse(null, { status: 404 });
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, max-age=86400",
      "Content-Security-Policy": "default-src 'none'",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function PUT(request: Request) {
  const { userId, kind } = await prepare(request);
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!kind) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (Number(request.headers.get("content-length") ?? 0) > PHOTO_LIMIT[kind]) {
    return NextResponse.json({ error: "too_big" }, { status: 413 });
  }
  const bytes = Buffer.from(await request.arrayBuffer());
  if (bytes.length > PHOTO_LIMIT[kind]) return NextResponse.json({ error: "too_big" }, { status: 413 });
  if (!pictureType(bytes)) return NextResponse.json({ error: "not_a_picture" }, { status: 415 });
  await savePhoto(userId, kind, bytes);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const { userId, kind } = await prepare(request);
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!kind) return NextResponse.json({ error: "invalid" }, { status: 400 });
  await removePhoto(userId, kind);
  return NextResponse.json({ ok: true });
}
