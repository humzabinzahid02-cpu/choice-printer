"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    let rafId = 0;
    let onScrollReveal: (() => void) | null = null;

    const timerId = window.setTimeout(() => {
      rafId = requestAnimationFrame(() => {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        const revealImmediately = (el: HTMLElement) => {
          if (el.hasAttribute("data-sr-wait")) {
            el.removeAttribute("data-sr-wait");
            el.setAttribute("data-sr", "");
          }
          if (el.classList.contains("gradient-text-animate")) {
            el.classList.add("gradient-text-animate--play");
          }
        };

        const observeAll = () => {
          const revealElements = Array.from(
            document.querySelectorAll<HTMLElement>("[data-sr-wait]")
          );
          const gradientHeadings = Array.from(
            document.querySelectorAll<HTMLElement>(
              ".gradient-text-animate:not(.gradient-text-animate-auto):not(.gradient-text-animate--play)"
            )
          );

          if (prefersReduced) {
            revealElements.forEach(revealImmediately);
            gradientHeadings.forEach(revealImmediately);
            return;
          }

          const vh = window.innerHeight || 800;
          [...revealElements, ...gradientHeadings].forEach((el) => {
            const rect = el.getBoundingClientRect();
            // Only reveal immediately if genuinely inside the visible viewport;
            // elements below the fold wait to animate cleanly as you scroll to them.
            if (rect.top < vh - 36 && rect.bottom > 0) {
              revealImmediately(el);
            } else {
              io?.observe(el);
            }
          });
        };

        if (!prefersReduced) {
          io = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const target = entry.target as HTMLElement;
                revealImmediately(target);
                io?.unobserve(target);
              });
            },
            {
              threshold: 0.18,
              rootMargin: "0px 0px -36px 0px",
            }
          );
        }

        observeAll();

        // Passive scroll fallback for older mobile browsers (e.g., iOS Safari on iPhone 6s)
        onScrollReveal = () => observeAll();
        window.addEventListener("scroll", onScrollReveal, { passive: true });

        // Watch for Suspense / dynamically streamed nodes so they never stay stuck at opacity: 0
        mo = new MutationObserver(() => {
          observeAll();
        });
        mo.observe(document.body, { childList: true, subtree: true });
      });
    }, 450);

    return () => {
      window.clearTimeout(timerId);
      cancelAnimationFrame(rafId);
      if (onScrollReveal) {
        window.removeEventListener("scroll", onScrollReveal);
      }
      io?.disconnect();
      mo?.disconnect();
    };
  }, [pathname]);

  return null;
}
