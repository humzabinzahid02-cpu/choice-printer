"use client";

import { useEffect } from "react";

/**
 * Lenis-matched desktop smooth wheel scroll (lerp: 0.1, frame-rate independent)
 * so headings and scroll-reveal cards trigger smoothly in view.
 * Native touch scrolling (iPhone/Android) and reduced-motion users keep native behavior.
 */
export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchPrimary = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouchPrimary) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let lastTime = 0;
    let isAnimating = false;

    const clampTarget = (y: number) => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.min(Math.max(y, 0), maxScroll);
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "instant" });
        isAnimating = false;
        lastTime = 0;
        return;
      }

      // Frame-rate independent exponential Lenis lerp (lerp = 0.1 @ 60fps)
      const factor = 1 - Math.pow(1 - 0.1, dt * 60);
      currentY += diff * factor;
      window.scrollTo({ top: currentY, behavior: "instant" });
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl?.closest(
          "textarea, select, [data-native-scroll], .overflow-y-auto"
        )
      ) {
        return;
      }

      if (e.ctrlKey || e.metaKey) return;

      e.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastTime = 0;
      }

      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
          ? e.deltaY * window.innerHeight
          : e.deltaY;

      targetY = clampTarget(targetY + delta);

      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
    };
  }, []);

  return null;
}
