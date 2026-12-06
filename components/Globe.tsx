"use client";
import { useEffect, useRef } from "react";

// Decorative network nodes (major world cities) — purely visual, no claims attached.
const NODES: [number, number][] = [[28.6, 77.2], [51.5, -0.1], [40.7, -74], [-33.9, 151.2], [35.7, 139.7], [-23.5, -46.6], [30, 31.2], [1.3, 103.8], [-1.3, 36.8], [55.7, 37.6], [19.4, -99.1], [52.5, 13.4]];
const ARCS: [number, number][] = [[0, 1], [1, 2], [0, 4], [0, 7], [2, 5], [1, 6], [6, 8], [3, 7], [9, 11], [2, 10], [4, 3], [0, 9]];
type V = [number, number, number];

const toVec = (lat: number, lon: number): V => {
  const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180;
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
};
const norm = (v: V): V => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const slerp = (a: V, b: V, t: number): V => {
  const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(d), s = Math.sin(w) || 1;
  const k1 = Math.sin((1 - t) * w) / s, k2 = Math.sin(t * w) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
};

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4 || matchMedia("(pointer: coarse)").matches;
    const DOTS = lowPower ? 700 : 1500;
    const dots: V[] = Array.from({ length: DOTS }, (_, i) => {
      const y = 1 - (i / (DOTS - 1)) * 2, r = Math.sqrt(1 - y * y), t = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    const nodes = NODES.map(([a, b]) => toVec(a, b));
    const arcs = ARCS.map(([a, b], i) => ({ a: nodes[a], b: nodes[b], off: i * 0.173 }));
    let w = 0, h = 0, dpr = 1, rot = 0.6, px = 0, tx = 0, raf = 0, visible = true;
    const tilt = 0.38;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
    };
    const proj = (v: V, cx: number, cy: number, R: number, lift = 1): [number, number, number] => {
      const x = v[0] * lift, y = v[1] * lift, z = v[2] * lift;
      const c = Math.cos(rot + px), s = Math.sin(rot + px);
      const x1 = x * c + z * s, z1 = -x * s + z * c;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const y2 = y * ct - z1 * st, z2 = y * st + z1 * ct;
      return [cx + x1 * R, cy - y2 * R, z2];
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w * 0.46, h * 0.5), cx = w / 2, cy = h * 0.54;
      const halo = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.35);
      halo.addColorStop(0, "rgba(127,152,196,0.22)"); halo.addColorStop(1, "rgba(127,152,196,0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, 7); ctx.fill();
      const body = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
      body.addColorStop(0, "rgba(22,38,84,0.85)"); body.addColorStop(1, "rgba(6,11,28,0.9)");
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(201,169,106,0.35)"; ctx.lineWidth = 1; ctx.stroke();

      for (const d of dots) {
        const [x, y, z] = proj(d, cx, cy, R);
        if (z <= 0) continue;
        ctx.fillStyle = `rgba(160,185,230,${0.12 + z * 0.5})`;
        ctx.fillRect(x, y, 1.4, 1.4);
      }
      const t = time / 1000;
      for (const a of arcs) {
        ctx.beginPath(); let pen = false;
        for (let i = 0; i <= 40; i++) {
          const k = i / 40, v = norm(slerp(a.a, a.b, k)), lift = 1 + 0.2 * Math.sin(Math.PI * k);
          const [x, y, z] = proj(v, cx, cy, R, lift);
          if (z < 0.02) { pen = false; continue; }
          pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true;
        }
        ctx.strokeStyle = "rgba(201,169,106,0.32)"; ctx.lineWidth = 1; ctx.stroke();
        const k = (t * 0.12 + a.off) % 1, v = norm(slerp(a.a, a.b, k));
        const [x, y, z] = proj(v, cx, cy, R, 1 + 0.2 * Math.sin(Math.PI * k));
        if (z > 0.02) { ctx.fillStyle = "#f3ecdc"; ctx.shadowColor = "#c9a96a"; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
      }
      nodes.forEach((n, i) => {
        const [x, y, z] = proj(n, cx, cy, R);
        if (z <= 0.02) return;
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i);
        ctx.fillStyle = `rgba(201,169,106,${0.15 + pulse * 0.2})`; ctx.beginPath(); ctx.arc(x, y, 7 + pulse * 4, 0, 7); ctx.fill();
        ctx.fillStyle = "#e9d7a8"; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
      });
    };

    let last = 0;
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(50, time - last); last = time;
      rot += dt * 0.00007; px += (tx - px) * 0.04;
      draw(time);
    };
    const onMove = (e: PointerEvent) => { tx = (e.clientX / window.innerWidth - 0.5) * 0.6; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(0); });
    ro.observe(canvas); resize();
    if (reduce) draw(0); else { raf = requestAnimationFrame(loop); window.addEventListener("pointermove", onMove); }
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
