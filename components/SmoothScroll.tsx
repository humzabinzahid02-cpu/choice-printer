"use client";

import { useEffect } from "react";

/**
 * Adds a smooth, weighted desktop wheel-scroll glide (similar to Lenis)
 * so scroll-triggered text reveals and heading color sweeps are seen cleanly.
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
    let isAnimating = false;

    const clampTarget = (y: number) => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.min(Math.max(y, 0), maxScroll);
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "instant" });
        isAnimating = false;
        return;
      }
      currentY += diff * 0.085;
      window.scrollTo({ top: currentY, behavior: "instant" });
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      // Allow native scrolling inside scrollable overlays/modals/inputs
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
      }

      // Normalize deltaMode (lines vs pixels) and apply gentle 0.85x damping
      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
          ? e.deltaY * window.innerHeight
          : e.deltaY;

      targetY = clampTarget(targetY + delta * 0.85);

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
