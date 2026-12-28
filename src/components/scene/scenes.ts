/** Living backgrounds, drawn by hand on a canvas. `t` is in seconds, sizes are in CSS pixels. */
export const SCENES = ["suzani", "night", "atlas", "aurora", "waves", "code"] as const;
export type SceneName = (typeof SCENES)[number];

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

const TAU = Math.PI * 2;
/** The same number for the same n, so that a scene looks equal on every visit. */
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const fill = (ctx: CanvasRenderingContext2D, w: number, h: number, stops: [number, string][], x = 0, y = h) => {
  const gradient = ctx.createLinearGradient(0, 0, x, y);
  for (const [at, colour] of stops) gradient.addColorStop(at, colour);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
};

export function petalRing(ctx: CanvasRenderingContext2D, count: number, inner: number, outer: number, width: number) {
  for (let i = 0; i < count; i++) {
    ctx.save();
    ctx.rotate((TAU / count) * i);
    ctx.beginPath();
    ctx.moveTo(0, -inner);
    ctx.bezierCurveTo(width, -inner - (outer - inner) * 0.35, width * 0.7, -outer + 4, 0, -outer);
    ctx.bezierCurveTo(-width * 0.7, -outer + 4, -width, -inner - (outer - inner) * 0.35, 0, -inner);
    ctx.stroke();
    ctx.restore();
  }
}

/** Embroidered rosettes that turn slowly, with the glint of a needle running along the thread. */
function rosette(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, t: number, colours: string[]) {
  const rings = [
    [8, 0.1, 0.27, 0.075],
    [16, 0.33, 0.52, 0.07],
    [24, 0.59, 0.78, 0.07],
    [32, 0.84, 1, 0.062],
  ] as const;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = Math.max(1, size / 190);
  rings.forEach(([count, inner, outer, width], index) => {
    ctx.save();
    ctx.rotate(t * 0.045 * (index % 2 ? -1 : 1) * (1 + index * 0.12));
    ctx.strokeStyle = colours[index % colours.length]!;
    petalRing(ctx, count, inner * size, outer * size, width * size);
    ctx.restore();
    ctx.strokeStyle = colours[index % colours.length]!;
    ctx.beginPath();
    ctx.arc(0, 0, (outer + 0.028) * size, 0, TAU);
    ctx.stroke();
    const angle = t * (0.5 - index * 0.07) * (index % 2 ? -1 : 1) + index * 2;
    const r = (outer + 0.028) * size;
    for (let k = 0; k < 14; k++) {
      ctx.fillStyle = `rgba(255,214,170,${0.9 * (1 - k / 14)})`;
      ctx.beginPath();
      ctx.arc(Math.cos(angle - k * 0.022 * (index % 2 ? -1 : 1)) * r, Math.sin(angle - k * 0.022 * (index % 2 ? -1 : 1)) * r, Math.max(0.6, (2.6 - k * 0.14) * (size / 260)), 0, TAU);
      ctx.fill();
    }
  });
  ctx.restore();
}

const suzani: Draw = (ctx, w, h, t) => {
  fill(ctx, w, h, [[0, "#1c0b24"], [1, "#35173f"]], w, h);
  const wide = w > 640 && w > h * 1.4;
  const size = wide ? Math.max(h * 0.86, 190) : Math.min(h * 0.8, w * 0.58);
  rosette(ctx, wide ? w * 0.82 : w * 1.02, wide ? h * 0.52 : h * 0.98, size, t, ["rgba(222,150,228,.55)", "rgba(255,166,104,.42)", "rgba(222,150,228,.4)", "rgba(168,205,126,.34)"]);
  if (wide) rosette(ctx, w * 0.06, h * 1.02, size * 0.5, -t, ["rgba(255,166,104,.3)", "rgba(222,150,228,.28)"]);
  for (let i = 0; i < 26; i++) {
    const x = (rnd(i) * w + Math.sin(t * 0.25 + i) * 24 + w) % w;
    const y = (rnd(i + 50) * h - t * (4 + rnd(i + 9) * 9) + h * 400) % h;
    ctx.fillStyle = `rgba(255,${190 + Math.floor(rnd(i + 3) * 50)},150,${0.12 + 0.5 * Math.abs(Math.sin(t * 0.8 + i * 1.7))})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.7 + rnd(i + 7) * 1.5, 0, TAU);
    ctx.fill();
  }
};

function skyline(ctx: CanvasRenderingContext2D, w: number, h: number, colour: string) {
  const u = Math.min(h * 0.5, w * 0.17);
  const ground = h;
  ctx.fillStyle = colour;
  const box = (x: number, width: number, height: number) => ctx.fillRect(x, ground - height, width, height);
  const dome = (x: number, r: number, base: number) => {
    ctx.beginPath();
    ctx.moveTo(x - r, ground - base);
    ctx.bezierCurveTo(x - r * 1.25, ground - base - r * 0.95, x - r * 0.35, ground - base - r * 1.25, x, ground - base - r * 1.75);
    ctx.bezierCurveTo(x + r * 0.35, ground - base - r * 1.25, x + r * 1.25, ground - base - r * 0.95, x + r, ground - base);
    ctx.fill();
    ctx.fillRect(x - 0.8, ground - base - r * 2.1, 1.6, r * 0.5);
  };
  const minaret = (x: number, height: number) => {
    ctx.beginPath();
    ctx.moveTo(x - u * 0.07, ground);
    ctx.lineTo(x - u * 0.045, ground - height);
    ctx.lineTo(x + u * 0.045, ground - height);
    ctx.lineTo(x + u * 0.07, ground);
    ctx.fill();
    ctx.fillRect(x - u * 0.075, ground - height - u * 0.04, u * 0.15, u * 0.05);
    dome(x, u * 0.045, height + u * 0.03);
  };
  const portal = (x: number, width: number, height: number) => {
    box(x, width, height);
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    const c = x + width / 2;
    const r = width * 0.27;
    ctx.moveTo(c - r, ground);
    ctx.lineTo(c - r, ground - height * 0.5);
    ctx.quadraticCurveTo(c - r, ground - height * 0.72, c, ground - height * 0.82);
    ctx.quadraticCurveTo(c + r, ground - height * 0.72, c + r, ground - height * 0.5);
    ctx.lineTo(c + r, ground);
    ctx.fill();
    ctx.restore();
  };
  for (const [at, size] of [[0.62, 1], [0.86, 0.8], [0.38, 0.72], [0.1, 0.55]] as const) {
    const x = w * at;
    const k = u * size;
    box(x - k * 0.95, k * 1.9, k * 0.42);
    dome(x - k * 0.62, k * 0.2, k * 0.42);
    dome(x + k * 0.62, k * 0.2, k * 0.42);
    portal(x - k * 0.33, k * 0.66, k * 0.8);
    minaret(x - k * 0.98, k * 0.92);
    minaret(x + k * 0.98, k * 0.92);
  }
}

/** The city never moves, so it is drawn once for each size. */
const skylines = new Map<string, HTMLCanvasElement>();

/** A starry night over domes and minarets. */
const night: Draw = (ctx, w, h, t) => {
  fill(ctx, w, h, [[0, "#070b24"], [0.55, "#1b2a63"], [1, "#a85a6c"]]);
  for (let i = 0; i < 110; i++) {
    const x = rnd(i) * w;
    const y = rnd(i + 200) ** 1.4 * h * 0.8;
    ctx.fillStyle = `rgba(255,248,226,${0.2 + 0.75 * Math.abs(Math.sin(t * (0.3 + rnd(i + 5)) + i))})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.5 + rnd(i + 11) * 1.1, 0, TAU);
    ctx.fill();
  }
  // Behind a tall page opening the moon keeps away from the title.
  const tall = h > 420;
  const mx = w * (tall ? (w > 1000 ? 0.49 : 0.84) : w < 700 ? 0.88 : 0.74);
  const my = tall ? (w > 1000 ? Math.min(h * 0.24, 190) : h * 0.45) : h * 0.4;
  const mr = Math.min(h * 0.13, 38);
  const glow = ctx.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 4);
  glow.addColorStop(0, "rgba(255,236,190,.5)");
  glow.addColorStop(1, "rgba(255,236,190,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
  // Both arcs of the crescent meet in the same two points.
  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate(-0.45);
  const [px, py, away] = [mr * Math.cos(0.7), mr * Math.sin(0.7), mr * 0.42];
  const side = Math.atan2(py, px - away);
  ctx.fillStyle = "#ffeec4";
  ctx.beginPath();
  ctx.arc(0, 0, mr, 0.7, TAU - 0.7);
  ctx.arc(away, 0, Math.hypot(px - away, py), -side, side, true);
  ctx.fill();
  ctx.restore();
  const cycle = t % 7;
  if (cycle < 1.1) {
    const n = Math.floor(t / 7);
    const p = cycle / 1.1;
    const x = w * (0.3 + rnd(n) * 0.6) - p * w * 0.22;
    const y = h * (0.06 + rnd(n + 4) * 0.2) + p * h * 0.28;
    const tail = ctx.createLinearGradient(x, y, x + w * 0.1, y - h * 0.13);
    tail.addColorStop(0, `rgba(255,255,255,${1 - p})`);
    tail.addColorStop(1, "rgba(255,255,255,0)");
    ctx.strokeStyle = tail;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w * 0.1, y - h * 0.13);
    ctx.stroke();
  }
  const scale = ctx.getTransform().a;
  const key = `${w}x${h}x${scale}`;
  let city = skylines.get(key);
  if (!city) {
    city = document.createElement("canvas");
    city.width = Math.ceil(w * scale);
    city.height = Math.ceil(h * scale);
    const layer = city.getContext("2d");
    if (layer) {
      layer.scale(scale, scale);
      skyline(layer, w, h, "#0b0a1f");
    }
    if (skylines.size > 4) skylines.clear();
    skylines.set(key, city);
  }
  ctx.drawImage(city, 0, 0, w, h);
};

const ATLAS = ["#7b2a7f", "#ff9c55", "#f7efe2", "#0f766e", "#cf2744", "#f2c14e"];

/** Atlas, the silk of Margilan: feathered stripes that sway like cloth. */
const atlas: Draw = (ctx, w, h, t) => {
  fill(ctx, w, h, [[0, "#51164f"], [1, "#7b2a7f"]]);
  const column = Math.max(64, Math.min(120, w / 9));
  const rows = Math.ceil(h / 74) + 2;
  for (let c = -1; c * column < w + column; c++) {
    const sway = (y: number) => Math.sin(y * 0.012 + t * 0.7 + c * 0.55) * 12 + Math.sin(y * 0.027 - t * 0.45 + c) * 4;
    for (let r = -1; r < rows; r++) {
      const cy = r * 74 + (Math.abs(c) % 2) * 37 + ((t * 7) % 74);
      const colour = ATLAS[(((c * 2 + r - Math.floor((t * 7) / 74)) % 6) + 6) % 6]!;
      for (const [k, tint] of [[1, colour], [0.62, ATLAS[(((c + r * 5 - Math.floor((t * 7) / 74) * 5 + 2) % 6) + 6) % 6]!], [0.28, "#2a0b2c"]] as const) {
        ctx.fillStyle = tint;
        ctx.beginPath();
        const steps = 14;
        for (let side = -1; side <= 1; side += 2) {
          for (let s = 0; s <= steps; s++) {
            const p = side < 0 ? s / steps : 1 - s / steps;
            const y = cy + (p - 0.5) * 70 * k;
            const feather = s % 2 ? 3.4 : -2.2;
            const x = c * column + column / 2 + sway(y) + side * (Math.sin(p * Math.PI) * column * 0.42 * k + feather);
            if (side < 0 && s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        }
        ctx.fill();
      }
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = ((i / 5) * w + Math.sin(t * 0.35 + i * 1.9) * 50 + w) % w;
    const fold = ctx.createLinearGradient(x - 90, 0, x + 90, 0);
    fold.addColorStop(0, "rgba(20,4,24,0)");
    fold.addColorStop(0.45, "rgba(20,4,24,.42)");
    fold.addColorStop(0.62, "rgba(255,240,255,.16)");
    fold.addColorStop(1, "rgba(255,240,255,0)");
    ctx.fillStyle = fold;
    ctx.fillRect(x - 90, 0, 180, h);
  }
};

let auroraCanvas: HTMLCanvasElement | null = null;

/** Northern lights over mountains. */
const aurora: Draw = (ctx, w, h, t) => {
  fill(ctx, w, h, [[0, "#04121f"], [1, "#0c3042"]]);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = `rgba(230,250,255,${0.15 + 0.6 * Math.abs(Math.sin(t * 0.5 + i * 2.1))})`;
    ctx.fillRect(rnd(i) * w, rnd(i + 90) * h * 0.7, 1.3, 1.3);
  }
  // The light is painted small and stretched, which makes it soft and cheap.
  auroraCanvas ??= document.createElement("canvas");
  const small = auroraCanvas.getContext("2d");
  if (small) {
    const cell = 12;
    const sw = Math.ceil(w / cell) + 2;
    const sh = Math.ceil(h / 4);
    auroraCanvas.width = sw;
    auroraCanvas.height = sh;
    small.globalCompositeOperation = "lighter";
    for (const [band, hue] of [[0, 158], [1, 176], [2, 288]] as const) {
      for (let i = 0; i < sw; i++) {
        const x = i * cell;
        const wave = Math.sin(x * 0.006 + t * 0.32 + band * 1.7) + Math.sin(x * 0.014 - t * 0.21 + band) * 0.5;
        const base = sh * (0.5 + band * 0.07 + wave * 0.13);
        const height = sh * (0.42 + 0.17 * Math.sin(x * 0.021 + t * 0.7 + band * 2));
        const light = 0.15 + 0.11 * Math.sin(x * 0.03 - t * 0.9 + band * 3);
        const ray = small.createLinearGradient(0, base - height, 0, base + sh * 0.08);
        ray.addColorStop(0, `hsla(${hue + 30},90%,60%,0)`);
        ray.addColorStop(0.75, `hsla(${hue},85%,58%,${light * 1.5})`);
        ray.addColorStop(1, `hsla(${hue},85%,60%,0)`);
        small.fillStyle = ray;
        small.fillRect(i, 0, 1, sh);
      }
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.imageSmoothingQuality = "low";
    ctx.drawImage(auroraCanvas, -cell / 2, 0, sw * cell, h);
    ctx.restore();
  }
  for (const [depth, colour] of [[0, "#0a2636"], [1, "#051724"]] as const) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let i = 0; i <= 12; i++) {
      const y = h * (0.8 + depth * 0.08) - (i % 2 ? 1 : 0.15) * h * (0.1 + rnd(i + depth * 20) * 0.16) * (1 - depth * 0.3);
      ctx.lineTo((w / 12) * i + (depth ? w / 30 : 0), y);
    }
    ctx.lineTo(w + 40, h);
    ctx.fill();
  }
};

/** An evening sea. */
const waves: Draw = (ctx, w, h, t) => {
  fill(ctx, w, h, [[0, "#ff9c55"], [0.4, "#e8607a"], [0.62, "#7b2a7f"], [1, "#2a1433"]]);
  const sx = w * 0.72;
  const sy = h * 0.42;
  const r = Math.min(h * 0.2, 60);
  const glow = ctx.createRadialGradient(sx, sy, r * 0.6, sx, sy, r * 3.4);
  glow.addColorStop(0, "rgba(255,236,190,.65)");
  glow.addColorStop(1, "rgba(255,236,190,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(sx - r * 3.4, sy - r * 3.4, r * 6.8, r * 6.8);
  ctx.fillStyle = "#fff0cd";
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, TAU);
  ctx.fill();
  const colours = ["#8e3a86", "#6d2a72", "#4d1d57", "#35123f"];
  colours.forEach((colour, index) => {
    const top = h * (0.5 + index * 0.12);
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 8; x += 8) {
      const y = top + Math.sin(x * (0.011 - index * 0.0015) + t * (0.55 + index * 0.2)) * (5 + index * 3) + Math.sin(x * 0.023 - t * 0.7 + index) * (2 + index);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w + 8, h);
    ctx.fill();
    for (let i = 0; i < 7; i++) {
      const y = top + 8 + i * h * 0.014;
      const width = r * (1.5 - i * 0.13) * (0.6 + 0.4 * Math.sin(t * 1.6 + i * 2 + index));
      ctx.fillStyle = `rgba(255,214,160,${(0.34 - i * 0.035) * (1 - index * 0.22)})`;
      ctx.fillRect(sx - width / 2 + Math.sin(t + i) * 5, y, Math.max(0, width), 1.6);
    }
  });
};

const GLYPHS = ["{ }", "</>", "if", "=>", "for", "SELECT", "π", "√x", "print", "a b c", "x²", "( )", "true", "git", "const", "∑", "am is are", "0 1"];

/** Words of all the subjects rise like bubbles. */
const code: Draw = (ctx, w, h, t) => {
  fill(ctx, w, h, [[0, "#0d1b2e"], [1, "#1f5f99"]], w, h);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const count = Math.round(Math.min(40, w / 26));
  for (let i = 0; i < count; i++) {
    const depth = 0.35 + rnd(i + 30) * 0.65;
    const speed = 7 + depth * 16;
    const span = h + 80;
    const y = h + 40 - ((t * speed + rnd(i) * span) % span);
    // Every word has a lane of its own, so words rarely cover each other.
    const x = ((i * 0.618034 + 0.05) % 1) * w + Math.sin(t * 0.4 + i * 1.3) * 12 * depth;
    const edge = Math.min(1, Math.max(0, (h + 30 - y) / 70)) * Math.min(1, Math.max(0, (y + 30) / 70));
    ctx.fillStyle = i % 5 === 0 ? `rgba(255,178,122,${depth * 0.8 * edge})` : `rgba(168,214,255,${depth * 0.55 * edge})`;
    ctx.font = `600 ${Math.round(12 + depth * 17)}px ui-monospace, Consolas, monospace`;
    ctx.fillText(GLYPHS[i % GLYPHS.length]!, x, y);
  }
};

export const DRAW: Record<SceneName, Draw> = { suzani, night, atlas, aurora, waves, code };
