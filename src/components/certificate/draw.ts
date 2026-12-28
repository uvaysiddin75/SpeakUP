import { petalRing } from "@/components/scene/scenes";

export type Paper = {
  title: string;
  given: string;
  name: string;
  reason: string;
  subject: string;
  details: string;
  dateLabel: string;
  date: string;
  author: string;
  checkLabel: string;
  link: string;
  note: string;
};

type Point = readonly [x: number, y: number];
/** The author's signature, invented for the site. It is not the one that he puts on documents. */
// prettier-ignore
const SIGNATURE: readonly (readonly Point[])[] = [
  [
    [8, 44], [20, 18], [30, 14], [24, 52], [28, 92], [50, 100], [74, 66], [90, 14], [96, 2], [86, 52], [92, 88],
    [106, 82], [120, 52], [124, 78], [136, 60], [146, 52], [142, 74], [156, 66], [166, 54], [168, 74], [182, 60],
    [210, 8], [224, -34], [216, -40], [202, 8], [196, 66], [210, 62], [238, 12], [252, -26], [244, -30], [230, 20],
    [228, 64], [244, 60], [256, 52], [262, 64], [290, 54], [350, 40], [430, 20],
  ],
  [[46, 132], [150, 112], [300, 92], [384, 86], [330, 100], [230, 116]],
];

/** A4, landscape. Everything is drawn in these units and scaled to the canvas. */
export const PAPER = { width: 1240, height: 877 };
const INK = "#2a1433";
const PLUM = "#7b2a7f";
const ORANGE = "#ff9c55";
const LOUD = '"Unbounded Variable", sans-serif';
const TEXT = '"Onest Variable", sans-serif';

export const loadFonts = (paper: Paper) =>
  Promise.all([
    document.fonts.load(`800 60px ${LOUD}`, paper.title + paper.name + paper.subject),
    document.fonts.load(`600 24px ${LOUD}`, "SpeakUp"),
    document.fonts.load(`400 24px ${TEXT}`, Object.values(paper).join("")),
    document.fonts.load(`600 24px ${TEXT}`, Object.values(paper).join("")),
  ]);

function rosette(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, colours: string[], width: number) {
  const rings = [
    [8, 0.1, 0.27, 0.075],
    [16, 0.33, 0.52, 0.07],
    [24, 0.59, 0.78, 0.07],
    [32, 0.84, 1, 0.062],
  ] as const;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = width;
  rings.forEach(([count, inner, outer, petal], index) => {
    ctx.strokeStyle = colours[index % colours.length]!;
    petalRing(ctx, count, inner * size, outer * size, petal * size);
    ctx.beginPath();
    ctx.arc(0, 0, (outer + 0.028) * size, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();
}

/** Draws a smooth line through the points like a pen: thick when it goes down, thin when it goes fast. */
function pen(ctx: CanvasRenderingContext2D, points: readonly Point[], width: number) {
  const STEPS = 16;
  const mix = (p: Point, q: Point, from: number, to: number, t: number): Point => {
    const part = to === from ? 0 : (t - from) / (to - from);
    return [p[0] + (q[0] - p[0]) * part, p[1] + (q[1] - p[1]) * part];
  };
  const gap = (p: Point, q: Point) => Math.max(0.001, Math.sqrt(Math.hypot(q[0] - p[0], q[1] - p[1])));
  const path: Point[] = [];
  // A centripetal Catmull-Rom curve: it goes through every point and makes no loops of its own.
  for (let i = 0; i < points.length - 1; i++) {
    const b = points[i]!;
    const c = points[i + 1]!;
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    const t1 = gap(a, b);
    const t2 = t1 + gap(b, c);
    const t3 = t2 + gap(c, d);
    for (let step = 0; step < STEPS; step++) {
      const t = t1 + ((t2 - t1) * step) / STEPS;
      const left = mix(a, b, 0, t1, t);
      const middle = mix(b, c, t1, t2, t);
      const right = mix(c, d, t2, t3, t);
      path.push(mix(mix(left, middle, 0, t2, t), mix(middle, right, t1, t3, t), t1, t2, t));
    }
  }
  path.push(points[points.length - 1]!);
  ctx.lineCap = "round";
  let current = width;
  for (let i = 1; i < path.length; i++) {
    const from = path[i - 1]!;
    const to = path[i]!;
    const speed = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const down = (to[1] - from[1]) / (speed || 1);
    current += (width * (1.05 + 0.35 * down - Math.min(0.55, speed * 0.055)) - current) * 0.18;
    const edge = Math.min(1, i / 10, (path.length - i) / 26);
    ctx.lineWidth = Math.max(0.5, current * (0.25 + 0.75 * edge));
    ctx.beginPath();
    ctx.moveTo(from[0], from[1]);
    ctx.lineTo(to[0], to[1]);
    ctx.stroke();
  }
}

/** Writes one line and makes the letters smaller when it does not fit. */
function line(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  font: (size: number) => string,
  size: number,
  room: number,
) {
  ctx.font = font(size);
  const width = ctx.measureText(text).width;
  if (width > room) ctx.font = font((size * room) / width);
  ctx.fillText(text, x, y);
}

/** Draws the certificate: an embroidered band on the left, the words on the right. */
export function drawCertificate(canvas: HTMLCanvasElement, paper: Paper) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width: W, height: H } = PAPER;
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const band = 330;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, band, H);
  ctx.clip();
  const cloth = ctx.createLinearGradient(0, 0, band, H);
  cloth.addColorStop(0, "#1c0b24");
  cloth.addColorStop(1, "#4a1f55");
  ctx.fillStyle = cloth;
  ctx.fillRect(0, 0, band, H);
  rosette(ctx, 40, 610, 330, ["rgba(222,150,228,.75)", ORANGE, "rgba(222,150,228,.6)", "rgba(168,205,126,.6)"], 1.8);
  rosette(ctx, 330, 60, 170, [ORANGE, "rgba(222,150,228,.6)"], 1.4);
  ctx.restore();
  ctx.fillStyle = ORANGE;
  ctx.fillRect(band, 0, 10, H);

  // The sign of SpeakUp
  ctx.save();
  ctx.translate(52, 52);
  ctx.scale(1.9, 1.9);
  ctx.fillStyle = ORANGE;
  ctx.fill(
    new Path2D("M14 3h20a11 11 0 0 1 11 11v16a11 11 0 0 1-11 11H16.5L6.2 46.3A2 2 0 0 1 3 44.7V14A11 11 0 0 1 14 3z"),
  );
  for (const [x, height, colour] of [
    [12.5, 8, "#3a1700"],
    [21, 15, "#3a1700"],
    [29.5, 23, "#ffffff"],
  ] as const) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.roundRect(x, 22 - height / 2, 6, height, 3);
    ctx.fill();
  }
  ctx.restore();
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 27px ${LOUD}`;
  ctx.fillText("SpeakUp", 52, 190);

  const x = band + 84;
  const room = W - x - 70;
  ctx.fillStyle = PLUM;
  line(ctx, paper.title, x, 158, (size) => `800 ${size}px ${LOUD}`, 62, room);
  ctx.fillStyle = "#6b5a72";
  line(ctx, paper.given, x, 252, (size) => `400 ${size}px ${TEXT}`, 25, room);
  ctx.fillStyle = INK;
  line(ctx, paper.name, x, 326, (size) => `700 ${size}px ${LOUD}`, 50, room);
  ctx.fillStyle = ORANGE;
  ctx.fillRect(x, 356, 120, 6);
  ctx.fillStyle = "#6b5a72";
  line(ctx, paper.reason, x, 432, (size) => `400 ${size}px ${TEXT}`, 25, room);
  ctx.fillStyle = INK;
  line(ctx, paper.subject, x, 492, (size) => `700 ${size}px ${LOUD}`, 40, room);
  ctx.fillStyle = "#6b5a72";
  line(ctx, paper.details, x, 540, (size) => `400 ${size}px ${TEXT}`, 25, room);

  const signX = W - 90 - 260;
  ctx.save();
  ctx.translate(signX + 6, 559);
  ctx.scale(0.58, 0.58);
  ctx.strokeStyle = "#1d2f8f";
  SIGNATURE.forEach((stroke) => pen(ctx, stroke, 5));
  ctx.restore();
  ctx.fillStyle = "#cdbfd3";
  ctx.fillRect(signX, 648, 260, 1.5);
  ctx.fillStyle = "#6b5a72";
  line(ctx, paper.author, signX, 674, (size) => `400 ${size}px ${TEXT}`, 19, 260);

  for (const [label, value, at, space] of [
    [paper.dateLabel, paper.date, x, 210],
    [paper.checkLabel, paper.link, x + 235, room - 235],
  ] as const) {
    ctx.fillStyle = "#6b5a72";
    line(ctx, label, at, 728, (size) => `400 ${size}px ${TEXT}`, 19, space);
    ctx.fillStyle = INK;
    line(ctx, value, at, 760, (size) => `600 ${size}px ${TEXT}`, 23, space);
  }
  ctx.fillStyle = "#6b5a72";
  line(ctx, paper.note, x, 822, (size) => `400 ${size}px ${TEXT}`, 17, room);
}

/** A PDF of one A4 page that holds one JPEG picture. */
export function pictureToPdf(jpeg: Uint8Array, width: number, height: number) {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const add = (part: string | Uint8Array) => {
    const bytes = typeof part === "string" ? encoder.encode(part) : part;
    chunks.push(bytes);
    length += bytes.length;
  };
  const object = (id: number, ...body: (string | Uint8Array)[]) => {
    offsets[id] = length;
    add(`${id} 0 obj\n`);
    body.forEach(add);
    add("\nendobj\n");
  };
  const content = "q 841.89 0 0 595.28 0 0 cm /P Do Q";
  add("%PDF-1.4\n");
  object(1, "<</Type/Catalog/Pages 2 0 R>>");
  object(2, "<</Type/Pages/Kids[3 0 R]/Count 1>>");
  object(3, "<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</P 4 0 R>>>>/Contents 5 0 R>>");
  object(
    4,
    `<</Type/XObject/Subtype/Image/Width ${width}/Height ${height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpeg.length}>>\nstream\n`,
    jpeg,
    "\nendstream",
  );
  object(5, `<</Length ${content.length}>>\nstream\n${content}\nendstream`);
  const start = length;
  add(
    `xref\n0 6\n0000000000 65535 f \n${offsets
      .slice(1)
      .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
      .join("")}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`,
  );
  return new Blob(chunks as BlobPart[], { type: "application/pdf" });
}
