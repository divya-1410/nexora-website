"use client";
import { useEffect, useRef } from "react";

// Cursor-reactive water-ripple rings. Off on touch devices, low-power devices and reduced motion.
export function Ripple() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext("2d")!, parent = c.parentElement!;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.hardwareConcurrency || 8) <= 2) return;
    const rings: { x: number; y: number; t: number }[] = [];
    let raf = 0, lx = -999, ly = -999, dpr = 1;
    const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr; };
    const frame = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, c.clientWidth, c.clientHeight);
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i], a = (now - r.t) / 1900;
        if (a >= 1) { rings.splice(i, 1); continue; }
        const e = 1 - Math.pow(1 - a, 3), alpha = Math.pow(1 - a, 2);
        [[1, 0.28, "201,169,106"], [0.7, 0.16, "127,152,196"], [0.42, 0.1, "243,236,220"]].forEach(([s, o, col]) => {
          ctx.beginPath(); ctx.arc(r.x, r.y, e * 170 * (s as number), 0, 7);
          ctx.strokeStyle = `rgba(${col},${alpha * (o as number)})`; ctx.lineWidth = 1.2; ctx.stroke();
        });
      }
      raf = rings.length ? requestAnimationFrame(frame) : 0;
      if (!rings.length) ctx.clearRect(0, 0, c.clientWidth, c.clientHeight);
    };
    const move = (e: PointerEvent) => {
      const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      if (Math.hypot(x - lx, y - ly) < 56) return;
      lx = x; ly = y; rings.push({ x, y, t: performance.now() });
      if (rings.length > 14) rings.shift();
      if (!raf) raf = requestAnimationFrame(frame);
    };
    resize(); addEventListener("resize", resize); parent.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); parent.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
