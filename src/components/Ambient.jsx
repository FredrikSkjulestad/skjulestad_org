"use client";

import { useEffect, useRef } from "react";

// Cursor-reactive ambient layer — slow-drifting orb + subtle grain overlay via CSS.
export default function Ambient({ enabled = true, hue = 70, intensity = 1 }) {
  const ref = useRef(null);
  const raf = useRef(0);
  const intensityRef = useRef(intensity);
  useEffect(() => { intensityRef.current = intensity; }, [intensity]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Mouse target & smoothed position
    let mx = w * 0.5, my = h * 0.35;
    let cx = mx, cy = my;
    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("mousemove", onMove, { passive: true });

    let t = 0;
    const draw = () => {
      t += 0.004;
      cx += (mx - cx) * 0.04;
      cy += (my - cy) * 0.04;

      ctx.clearRect(0, 0, w, h);

      // Drift offsets (very slow)
      const drift = {
        x: Math.cos(t * 0.7) * 80,
        y: Math.sin(t * 0.9) * 60,
      };

      // Primary orb — near cursor
      const k = intensityRef.current;
      const radius = 520 + k * 120;
      const g1 = ctx.createRadialGradient(cx + drift.x, cy + drift.y, 0, cx + drift.x, cy + drift.y, radius);
      g1.addColorStop(0, `oklch(0.78 0.13 ${hue} / ${(0.10 * k).toFixed(3)})`);
      g1.addColorStop(0.5, `oklch(0.72 0.12 ${hue} / ${(0.035 * k).toFixed(3)})`);
      g1.addColorStop(1, `oklch(0.5 0.1 ${hue} / 0)`);
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Secondary orb — opposite hue, opposite drift
      const ox = w - (cx + drift.x * 1.2);
      const oy = h - (cy + drift.y * 1.2);
      const g2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, 620 + k * 120);
      g2.addColorStop(0, `oklch(0.6 0.08 ${(hue + 180) % 360} / ${(0.06 * k).toFixed(3)})`);
      g2.addColorStop(1, `oklch(0.5 0.05 ${(hue + 180) % 360} / 0)`);
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Hairline horizon
      ctx.fillStyle = "oklch(0.25 0.005 80 / 0.35)";
      ctx.fillRect(0, h * 0.72, w, 1);

      raf.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", onMove);
      ro.disconnect();
    };
  }, [enabled, hue]);

  return (
    <>
      {enabled && <div id="ambient"><canvas ref={ref} /></div>}
      <div className="grain" />
    </>
  );
}
