"use client";

import { useEffect, useRef } from "react";

const ORBS = [
  { color: [83, 164, 207], xRatio: 0.18, yRatio: 0.35, r: 220, speed: 0.35, alpha: 0.09 },
  { color: [218, 91, 155], xRatio: 0.82, yRatio: 0.4, r: 240, speed: 0.28, alpha: 0.08 },
  { color: [243, 213, 115], xRatio: 0.5, yRatio: 0.78, r: 200, speed: 0.32, alpha: 0.06 },
];

export function InteractiveIndustriesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let animId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      active: false,
    };

    const ripples: { x: number; y: number; r: number; alpha: number }[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    const parent = canvas.parentElement;
    if (parent) ro.observe(parent);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        pointer.active = true;
      }
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 10,
        alpha: 0.45,
      });
    };

    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerleave", onLeave);
    parent?.addEventListener("pointerdown", onDown);

    const startTime = performance.now();

    const draw = (now: number) => {
      const t = prefersReduced ? 0 : Math.max(0, (now - startTime) * 0.001);
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.1;
        pointer.y += (pointer.ty - pointer.y) * 0.1;
      }

      // 1. Slow drifting CMYK ambient glow orbs (no hard lines)
      ORBS.forEach((orb, idx) => {
        const ox =
          width * orb.xRatio +
          (prefersReduced ? 0 : Math.sin(t * orb.speed + idx * 2) * 35);
        const oy =
          height * orb.yRatio +
          (prefersReduced ? 0 : Math.cos(t * orb.speed * 0.8 + idx) * 25);

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r);
        grad.addColorStop(
          0,
          `rgba(${orb.color[0]}, ${orb.color[1]}, ${orb.color[2]}, ${orb.alpha})`
        );
        grad.addColorStop(1, "rgba(19, 19, 18, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // 2. Interactive cursor spotlight
      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          230
        );
        grad.addColorStop(0, "rgba(83, 164, 207, 0.14)");
        grad.addColorStop(0.5, "rgba(218, 91, 155, 0.06)");
        grad.addColorStop(1, "rgba(19, 19, 18, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Interactive dot matrix grid that reacts to cursor proximity
      const spacing = 30;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * spacing;
          const by = r * spacing;

          let dx = 0;
          let dy = 0;
          let boost = 0;

          if (pointer.active) {
            const distX = bx - pointer.x;
            const distY = by - pointer.y;
            const dist = Math.hypot(distX, distY);
            const maxR = 175;
            if (dist < maxR && dist > 0.01) {
              const force = (1 - dist / maxR) * 14;
              dx = (distX / dist) * force;
              dy = (distY / dist) * force;
              boost = 1 - dist / maxR;
            }
          }

          const pulse = prefersReduced
            ? 0.5
            : 0.5 + 0.5 * Math.sin(t * 0.9 + c * 0.35 + r * 0.35);

          const radius = 1.0 + boost * 2.2 + pulse * 0.45;
          const alpha = 0.08 + boost * 0.5 + pulse * 0.04;

          ctx.beginPath();
          ctx.arc(bx + dx, by + dy, radius, 0, Math.PI * 2);
          ctx.fillStyle =
            boost > 0.25
              ? `rgba(83, 164, 207, ${alpha.toFixed(3)})`
              : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 4. Click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.5;
        rp.alpha *= 0.95;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(218, 91, 155, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(i, 1);
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
      parent?.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full pointer-events-none"
    />
  );
}
