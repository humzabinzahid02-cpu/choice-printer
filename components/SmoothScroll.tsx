"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Official Lenis smooth scroll with weighted inertia (lerp: 0.055, wheelMultiplier: 0.65)
 * so desktop wheel/trackpad scrolling glides slowly and smoothly without jumping.
 * Respects reduced-motion and leaves scrollable modals/drawers native.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.095,
      wheelMultiplier: 0.85,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
      prevent: (node) =>
        Boolean(
          node instanceof Element &&
            node.closest(".overflow-y-auto, [data-native-scroll], textarea, select")
        ),
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.resize();
  }, [pathname]);

  return null;
}
