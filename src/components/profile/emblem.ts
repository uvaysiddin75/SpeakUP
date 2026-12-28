import { z } from "zod";

/** The emblem maker: a sign in a frame, drawn on a canvas. */
export const FRAMES = ["bubble", "circle", "shield", "star", "flower", "hexagon"] as const;
export const SIGNS = ["letters", "star", "bolt", "book", "crown", "heart", "code", "leaf", "moon"] as const;
export const PATTERNS = ["plain", "rays", "rings", "petals"] as const;
export const PALETTES = [
  ["#7b2a7f", "#ff9c55", "#ffffff"],
  ["#0f766e", "#f2c14e", "#ffffff"],
  ["#1f5f99", "#8ed1ff", "#ffffff"],
  ["#cf2744", "#ffd1a8", "#ffffff"],
  ["#1d1330", "#c48bff", "#ffe9a8"],
  ["#f2c14e", "#d98c00", "#3a1700"],
  ["#4c7a2f", "#c5e69f", "#ffffff"],
  ["#fbf3ea", "#ff9c55", "#7b2a7f"],
] as const;

export type Emblem = {
  frame: (typeof FRAMES)[number];
  sign: (typeof SIGNS)[number];
  pattern: (typeof PATTERNS)[number];
  palette: number;
  letters: string;
};

export const emblemSchema = z.object({
  frame: z.enum(FRAMES),
  sign: z.enum(SIGNS),
  pattern: z.enum(PATTERNS),
  palette: z.number().int().min(0).max(PALETTES.length - 1),
  letters: z.string().max(6),
});

/** For people who have not made an emblem: the first letter of the name, always in the same colours. */
export function defaultEmblem(name: string): Emblem {
  const sum = Array.from(name).reduce((total, letter) => total + letter.codePointAt(0)!, 0);
  return {
    frame: FRAMES[sum % FRAMES.length]!,
    sign: "letters",
    pattern: "plain",
    palette: sum % (PALETTES.length - 1),
    letters: Array.from(name)[0] ?? "S",
  };
}

const TAU = Math.PI * 2;

/** All frames fit into a square from -1 to 1. */
function framePath(frame: Emblem["frame"]) {
  const path = new Path2D();
  const corners = (count: number, radius: (i: number) => number, turn = -Math.PI / 2) => {
    for (let i = 0; i < count; i++) {
      const angle = (TAU / count) * i + turn;
      path.lineTo(Math.cos(angle) * radius(i), Math.sin(angle) * radius(i));
    }
    path.closePath();
  };
  if (frame === "circle") path.arc(0, 0, 0.94, 0, TAU);
  else if (frame === "hexagon") corners(6, () => 0.96);
  else if (frame === "star") corners(16, (i) => (i % 2 ? 0.76 : 0.98));
  else if (frame === "flower") {
    for (let i = 0; i < 8; i++) {
      const angle = (TAU / 8) * i;
      path.moveTo(0, 0);
      path.arc(Math.cos(angle) * 0.62, Math.sin(angle) * 0.62, 0.34, 0, TAU);
    }
    path.arc(0, 0, 0.7, 0, TAU);
  } else if (frame === "shield") {
    path.moveTo(0, -0.96);
    path.bezierCurveTo(0.3, -0.76, 0.6, -0.7, 0.84, -0.7);
    path.bezierCurveTo(0.9, 0.1, 0.62, 0.66, 0, 0.97);
    path.bezierCurveTo(-0.62, 0.66, -0.9, 0.1, -0.84, -0.7);
    path.bezierCurveTo(-0.6, -0.7, -0.3, -0.76, 0, -0.96);
  } else {
    path.moveTo(-0.44, -0.92);
    path.lineTo(0.44, -0.92);
    path.quadraticCurveTo(0.92, -0.92, 0.92, -0.44);
    path.lineTo(0.92, 0.26);
    path.quadraticCurveTo(0.92, 0.74, 0.44, 0.74);
    path.lineTo(-0.34, 0.74);
    path.lineTo(-0.92, 0.98);
    path.lineTo(-0.92, -0.44);
    path.quadraticCurveTo(-0.92, -0.92, -0.44, -0.92);
  }
  path.closePath();
  return path;
}

/** Signs in a square from 0 to 24 */
const SIGN_PATHS: Partial<Record<Emblem["sign"], string>> = {
  star: "M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.200l-6.100 3.400 1.400-6.800L2.200 9.100l6.900-.8z",
  bolt: "M13.500 1.500L4 14h6.500L9 22.500 19.500 9.500H13z",
  book: "M12 6C9.500 4.200 6 3.700 2 4v14.500c4-.3 7.500.2 10 2 2.500-1.800 6-2.300 10-2V4c-4-.3-7.500.2-10 2zm-.8 1.900v10.300C9 17.100 6.500 16.700 3.800 16.700V5.700c2.900 0 5.400.6 7.400 2.200zm1.600 0c2-1.600 4.500-2.200 7.400-2.200v11c-2.700 0-5.200.4-7.400 1.500z",
  crown: "M3 18.500h18V21H3zM2.500 6.500l5 4L12 3l4.500 7.500 5-4L20 17H4z",
  heart: "M12 21S2.500 15 2.500 8.700C2.500 5.500 5 3.300 7.700 3.300c1.800 0 3.400 1 4.300 2.500.9-1.500 2.500-2.500 4.300-2.500 2.700 0 5.200 2.200 5.200 5.400C21.500 15 12 21 12 21z",
  code: "M8.300 5.800L2 12l6.300 6.200 1.900-1.900L5.900 12l4.300-4.300zM15.700 5.800L22 12l-6.300 6.200-1.900-1.900 4.300-4.300-4.300-4.300z",
  leaf: "M21 3C10 3 4 7.500 4 14.500c0 1.300.3 2.500.8 3.500L3 21l1.700 1 1.900-3c1.100.6 2.400 1 3.900 1C17.500 20 21 14 21 3zM8 16.500C10 12 13 9 17 7c-3 3-5.500 6-7.200 10.200z",
  moon: "M20.500 14.800A9 9 0 0 1 9.200 3.500 9 9 0 1 0 20.500 14.800z",
};

export function drawEmblem(canvas: HTMLCanvasElement, emblem: Emblem, background?: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const size = canvas.width;
  const [main, second, ink] = PALETTES[emblem.palette] ?? PALETTES[0];
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, size, size);
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, size, size);
  }
  const half = size / 2;
  const frame = framePath(emblem.frame);
  ctx.save();
  ctx.translate(half, half);
  ctx.scale(half * 0.96, half * 0.96);
  ctx.clip(frame);
  ctx.fillStyle = main;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.fillStyle = second;
  ctx.strokeStyle = second;
  ctx.globalAlpha = 0.34;
  if (emblem.pattern === "rays") {
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 1.5, (TAU / 12) * i, (TAU / 12) * (i + 0.5));
      ctx.fill();
    }
  } else if (emblem.pattern === "rings") {
    ctx.lineWidth = 0.07;
    for (const r of [0.3, 0.52, 0.74, 0.96]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.stroke();
    }
  } else if (emblem.pattern === "petals") {
    for (let i = 0; i < 16; i++) {
      ctx.save();
      ctx.rotate((TAU / 16) * i);
      ctx.beginPath();
      ctx.moveTo(0, -0.52);
      ctx.bezierCurveTo(0.13, -0.68, 0.1, -0.88, 0, -0.95);
      ctx.bezierCurveTo(-0.1, -0.88, -0.13, -0.68, 0, -0.52);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();

  const middle = half * (emblem.frame === "bubble" ? 0.92 : emblem.frame === "shield" ? 0.95 : 1);
  ctx.fillStyle = ink;
  const sign = SIGN_PATHS[emblem.sign];
  if (sign) {
    const scale = (size * 0.44) / 24;
    ctx.save();
    ctx.translate(half - 12 * scale, middle - 12 * scale);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(sign), "evenodd");
    ctx.restore();
  } else {
    const text = emblem.letters.trim().slice(0, 3).toUpperCase() || "S";
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    let height = size * 0.42;
    ctx.font = `800 ${height}px "Unbounded Variable", system-ui, sans-serif`;
    const width = ctx.measureText(text).width;
    if (width > size * 0.58) {
      height *= (size * 0.58) / width;
      ctx.font = `800 ${height}px "Unbounded Variable", system-ui, sans-serif`;
    }
    const box = ctx.measureText(text);
    ctx.fillText(text, half, middle + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2);
  }
}
