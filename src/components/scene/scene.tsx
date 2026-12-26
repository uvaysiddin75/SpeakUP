"use client";

import { useEffect, useRef } from "react";
import { DRAW, type SceneName } from "@/components/scene/scenes";
import { cn } from "@/lib/utils";

const FRAME_MS = 1000 / 30;

/**
 * Fills its parent with a living background. It stops when it is off the screen or the tab is hidden,
 * and stands still for people who asked their device for less motion.
 */
export function Scene({ name, className }: { name: SceneName; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const draw = DRAW[name];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let time = 20;
    let visible = true;
    let width = 0;
    let height = 0;

    const paint = () => {
      if (!width || !height) return;
      const scale = canvas.width / width;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw(ctx, width, height, time);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS - 2) return;
      time += Math.min(0.1, last ? (now - last) / 1000 : 0);
      last = now;
      paint();
    };
    const update = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !still.matches) frame = requestAnimationFrame(loop);
      else paint();
    };
    const size = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      paint();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      update();
    });
    size.observe(canvas);
    view.observe(canvas);
    document.addEventListener("visibilitychange", update);
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", update);
      still.removeEventListener("change", update);
    };
  }, [name]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
