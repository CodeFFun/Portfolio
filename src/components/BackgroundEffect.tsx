"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";

type Dot = { x: number; y: number; vx: number; vy: number };
const LINK_DIST = 130;

/** Drifting constellation in the accent colour; toggled from the Theme card. */
export function BackgroundEffect() {
  const { bg, accent, scheme } = useTheme();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!bg || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((innerWidth * innerHeight) / 18000);
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      for (const d of dots) {
        if (!still) {
          d.x = (d.x + d.vx + innerWidth) % innerWidth;
          d.y = (d.y + d.vy + innerHeight) % innerHeight;
        }
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dist = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y);
          if (dist > LINK_DIST) continue;
          ctx.globalAlpha = (1 - dist / LINK_DIST) * 0.35;
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
      }
      if (!still) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [bg, accent, scheme]);

  return <canvas ref={ref} className="bg-effect" hidden={!bg} aria-hidden />;
}
