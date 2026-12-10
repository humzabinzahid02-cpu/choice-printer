"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, X, MapPin, Mail, Phone, Award } from "lucide-react";
import { BRAND } from "@/lib/site-data";

export function FloatingControls() {
  const [showQuotePill, setShowQuotePill] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const nearBottom = y + winHeight > docHeight - 360;
      setShowQuotePill(y > 420 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Right-Edge Vertical INFO Tab (hidden on narrow mobile to prevent hero overlap) */}
      <button
        type="button"
        onClick={() => setInfoOpen(true)}
        aria-label="Business Information"
        className="hidden sm:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 items-center justify-center rounded-l-lg border border-r-0 border-white/20 bg-[#161615] px-2 py-4 text-[11px] font-bold tracking-[0.2em] text-white shadow-lg hover:bg-white hover:text-black transition-colors cursor-pointer"
        style={{ writingMode: "vertical-rl" }}
      >
        INFO
      </button>

      {/* Bottom-Right Floating Get Quote Pill */}
      <Link
        href="/quote"
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-black shadow-2xl transition-all duration-300 hover:bg-neutral-200 ${
          showQuotePill
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        Get Quote <ArrowRight className="h-4 w-4" />
      </Link>

      {/* Business Information Drawer */}
      {infoOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="relative h-full w-full max-w-md bg-[#111110] border-l border-white/10 p-6 sm:p-8 overflow-y-auto text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Business Information
                </p>
                <h2 className="mt-1 text-xl font-bold">{BRAND.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                aria-label="Close Business Information"
                className="rounded-lg border border-white/15 p-2 text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#53A4CF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Headquarters & Plant</p>
                  <p className="mt-1 text-neutral-400">{BRAND.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#DA5B9B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Direct Email</p>
                  <p className="mt-1 text-neutral-400">{BRAND.emailGeneral}</p>
                  <p className="text-neutral-400">{BRAND.emailQuotes}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#F3D573] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Telephone</p>
                  <p className="mt-1 text-neutral-400">{BRAND.phonePrimary}</p>
                  <p className="text-neutral-400">{BRAND.phoneSecondary}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-[#0F5A45] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Certifications & Specialization</p>
                  <p className="mt-1 text-neutral-400">
                    FSC® Chain-of-Custody (SGSHK-COC-430102) · OEKO-TEX® Standard 100 · Textile & Pharmaceutical Packaging
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
              <Link
                href="/quote"
                onClick={() => setInfoOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
              >
                Request Instant Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                onClick={() => setInfoOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
