"use client";

const toBlob = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

/** WebP where the browser can write it, JPEG elsewhere, small enough for `limit` bytes. */
export async function encodePicture(canvas: HTMLCanvasElement, limit: number): Promise<Blob | null> {
  for (const quality of [0.86, 0.7, 0.5, 0.3]) {
    let blob = await toBlob(canvas, "image/webp", quality);
    if (blob?.type !== "image/webp") blob = await toBlob(canvas, "image/jpeg", quality);
    if (blob && blob.size <= limit) return blob;
  }
  return null;
}

/** Reads a photo, crops its middle to the given shape and removes everything hidden in the file (place, camera). */
export async function cropPhoto(file: File, width: number, height: number, limit: number) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
    return await encodePicture(canvas, limit);
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function sendPhoto(kind: "avatar" | "cover", blob: Blob) {
  const response = await fetch(`/api/profile/photo?kind=${kind}`, {
    method: "PUT",
    headers: { "Content-Type": blob.type },
    body: blob,
  }).catch(() => null);
  return Boolean(response?.ok);
}
