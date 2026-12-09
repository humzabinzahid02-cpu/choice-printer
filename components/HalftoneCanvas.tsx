"use client";

import { useEffect, useRef } from "react";

const CMYK_PALETTE = [
  [83, 164, 207], // Cyan #53A4CF
  [218, 91, 155], // Magenta #DA5B9B
  [243, 213, 115], // Yellow #F3D573
  [255, 255, 255], // Crisp White accent on dark
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function HalftoneCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      active: false,
    };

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

    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerleave", onLeave);

    const startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = prefersReduced
        ? 0
        : Math.max(0, (now - startTime) * 0.00035);
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.12;
        pointer.y += (pointer.ty - pointer.y) * 0.12;
      }

      const isMobile = width < 768;
      const spacing = isMobile ? 20 : 24;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      const paletteIdx = Math.floor(elapsed) % CMYK_PALETTE.length;
      const nextIdx = (paletteIdx + 1) % CMYK_PALETTE.length;
      const mix = elapsed - Math.floor(elapsed);

      const rCol = Math.round(
        lerp(CMYK_PALETTE[paletteIdx][0], CMYK_PALETTE[nextIdx][0], mix)
      );
      const gCol = Math.round(
        lerp(CMYK_PALETTE[paletteIdx][1], CMYK_PALETTE[nextIdx][1], mix)
      );
      const bCol = Math.round(
        lerp(CMYK_PALETTE[paletteIdx][2], CMYK_PALETTE[nextIdx][2], mix)
      );

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * spacing + spacing * 0.5;
          const y = row * spacing + spacing * 0.5;

          let edgeFactor = 0;
          if (isMobile) {
            const ny = Math.abs(y / height - 0.5) * 2;
            edgeFactor = Math.max(0, (ny - 0.35) / 0.65);
          } else {
            const nx = Math.abs(x / width - 0.5) * 2;
            edgeFactor = Math.max(0, (nx - 0.32) / 0.68);
          }

          let dx = 0;
          let dy = 0;
          let hoverBoost = 0;

          if (pointer.active) {
            const distX = x - pointer.x;
            const distY = y - pointer.y;
            const dist = Math.hypot(distX, distY);
            const maxR = 160;
            if (dist < maxR && dist > 0.01) {
              const force = (1 - dist / maxR) * 10;
              dx = (distX / dist) * force;
              dy = (distY / dist) * force;
              hoverBoost = 1 - dist / maxR;
            }
          }

          const combinedFactor = Math.max(edgeFactor, hoverBoost * 0.75);
          if (combinedFactor <= 0.02) continue;

          const wave = prefersReduced
            ? 1
            : 0.78 +
              0.22 *
                Math.sin(elapsed * 4.5 + col * 0.35 + row * 0.25);

          const radius = Math.max(
            0.6,
            (edgeFactor * 5.2 + hoverBoost * 2.8) * wave
          );
          const alpha = Math.min(
            0.55,
            (edgeFactor * 0.42 + hoverBoost * 0.28) * wave
          );

          ctx.beginPath();
          ctx.arc(x + dx, y + dy, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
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
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full pointer-events-none ${className}`}
    />
  );
}
