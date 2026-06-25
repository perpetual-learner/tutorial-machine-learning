"use client";

import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  /** 0..1 height of the MD threshold line */
  threshold?: number;
  showLabels?: boolean;
};

/**
 * Live "peak shaving" demand monitor.
 * Renders a scrolling demand curve; demand above the MD threshold is clipped
 * (the grid only draws to the line) and the shaved area is filled by the
 * battery — visualising the core value proposition.
 */
export default function PeakShavingChart({
  className = "",
  threshold = 0.62,
  showLabels = true,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Deterministic demand profile as a function of position (x in "hours").
    const demand = (t: number) => {
      const base =
        0.34 +
        0.1 * Math.sin(t * 0.6) +
        0.07 * Math.sin(t * 1.7 + 1.2) +
        0.05 * Math.sin(t * 3.1 + 0.4);
      // Sharp recurring peaks (production start-ups / compressor kicks)
      const peak = (center: number, amp: number, w: number) =>
        amp * Math.exp(-Math.pow((t % 12) - center, 2) / w);
      const spikes =
        peak(3.0, 0.42, 0.5) +
        peak(6.2, 0.34, 0.35) +
        peak(8.8, 0.5, 0.45) +
        peak(10.6, 0.26, 0.3);
      return Math.min(0.98, base + spikes);
    };

    const padX = 8;

    const draw = (scroll: number) => {
      ctx.clearRect(0, 0, width, height);

      const plotW = width - padX * 2;
      const plotH = height;
      const thresholdY = plotH * (1 - threshold);
      const samples = 160;
      const span = 12; // hours visible

      const toX = (i: number) => padX + (i / samples) * plotW;
      const toY = (v: number) => plotH - v * plotH;
      const tAt = (i: number) => (i / samples) * span + scroll;

      // ---- faint grid ----
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      for (let g = 1; g < 5; g++) {
        const y = (plotH / 5) * g;
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(width - padX, y);
        ctx.stroke();
      }

      // ---- raw demand (what it would be) ----
      const rawPath = new Path2D();
      for (let i = 0; i <= samples; i++) {
        const x = toX(i);
        const y = toY(demand(tAt(i)));
        i === 0 ? rawPath.moveTo(x, y) : rawPath.lineTo(x, y);
      }

      // ---- shaved area (battery discharge) fill: between threshold and raw, where raw > threshold ----
      const shaveFill = ctx.createLinearGradient(0, 0, 0, plotH);
      shaveFill.addColorStop(0, "rgba(255,45,85,0.55)");
      shaveFill.addColorStop(1, "rgba(255,107,44,0.12)");
      ctx.fillStyle = shaveFill;
      for (let i = 0; i < samples; i++) {
        const v0 = demand(tAt(i));
        const v1 = demand(tAt(i + 1));
        if (v0 <= threshold && v1 <= threshold) continue;
        ctx.beginPath();
        ctx.moveTo(toX(i), toY(Math.max(v0, threshold)));
        ctx.lineTo(toX(i + 1), toY(Math.max(v1, threshold)));
        ctx.lineTo(toX(i + 1), thresholdY);
        ctx.lineTo(toX(i), thresholdY);
        ctx.closePath();
        ctx.fill();
      }

      // dashed raw line (faint — the avoided peak)
      ctx.save();
      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = "rgba(255,80,80,0.45)";
      ctx.lineWidth = 1.4;
      ctx.stroke(rawPath);
      ctx.restore();

      // ---- grid draw after shaving (capped at threshold) ----
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const v = Math.min(demand(tAt(i)), threshold);
        const x = toX(i);
        const y = toY(v);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      // glow
      ctx.save();
      ctx.shadowColor = "rgba(47,212,255,0.7)";
      ctx.shadowBlur = 14;
      ctx.strokeStyle = "#2FD4FF";
      ctx.lineWidth = 2.2;
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.restore();

      // area under the shaved line
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const v = Math.min(demand(tAt(i)), threshold);
        const x = toX(i);
        const y = toY(v);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.lineTo(width - padX, plotH);
      ctx.lineTo(padX, plotH);
      ctx.closePath();
      const underFill = ctx.createLinearGradient(0, 0, 0, plotH);
      underFill.addColorStop(0, "rgba(47,212,255,0.16)");
      underFill.addColorStop(1, "rgba(47,212,255,0)");
      ctx.fillStyle = underFill;
      ctx.fill();

      // ---- threshold line (MD target) ----
      ctx.save();
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = "rgba(255,45,45,0.85)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padX, thresholdY);
      ctx.lineTo(width - padX, thresholdY);
      ctx.stroke();
      ctx.restore();

      if (showLabels) {
        ctx.font =
          "500 10px ui-sans-serif, system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "rgba(255,90,90,0.95)";
        ctx.fillText("MD TARGET", padX + 4, thresholdY - 6);
        ctx.fillStyle = "rgba(47,212,255,0.95)";
        ctx.fillText("GRID DRAW", padX + 4, plotH - 10);
      }
    };

    if (reduce) {
      draw(0);
      return () => {
        ro.disconnect();
      };
    }

    let start = performance.now();
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      draw(elapsed * 0.7); // scroll speed
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [threshold, showLabels]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      role="presentation"
    />
  );
}
