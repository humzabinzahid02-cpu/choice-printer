"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Box,
  Boxes,
  Film,
  FlaskConical,
  Grid3x3,
  Layers,
  Package,
  Printer,
  Shield,
  ShoppingBag,
  Sparkles,
  Sticker,
  Tags,
} from "lucide-react";
import { HalftoneCanvas } from "@/components/HalftoneCanvas";
import { OptionCardVisual } from "@/components/OptionCardVisual";
import {
  OPTIONS_CATEGORIES,
  type OptionIconKey,
} from "@/lib/options-data";

const ICON_MAP: Record<OptionIconKey, React.ComponentType<{ className?: string }>> = {
  box: Box,
  sparkles: Sparkles,
  film: Film,
  package: Package,
  printer: Printer,
  layers: Layers,
  grid: Grid3x3,
  flask: FlaskConical,
  shield: Shield,
  boxes: Boxes,
  sticker: Sticker,
  tags: Tags,
  bag: ShoppingBag,
};

export default function OptionsPage() {
  const [selectedId, setSelectedId] = useState(OPTIONS_CATEGORIES[0].id);

  const activeCategory =
    OPTIONS_CATEGORIES.find((c) => c.id === selectedId) ??
    OPTIONS_CATEGORIES[0];

  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* =======================================================
          HERO SECTION (Matches colourclubprinters.com/options)
          ======================================================= */}
      <section className="relative py-20 sm:py-24 bg-[#131312] overflow-hidden min-h-[min(640px,calc(100vh-72px))] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <HalftoneCanvas />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#1A1A18] text-white border border-white/15 rounded-full text-sm font-medium mb-8 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.45)]">
            Option Library
          </div>

          <h1 className="text-[48px] sm:text-[60px] md:text-[70px] lg:text-[78px] font-bold mb-8 leading-tight tracking-tight">
            <span className="gradient-text-animate gradient-text-animate-auto inline">
              Packaging Options Library
            </span>
          </h1>

          <p className="font-semibold leading-[25px] text-neutral-300 max-w-2xl mx-auto text-base sm:text-lg">
            Explore our comprehensive catalog of materials, finishes, and
            printing options. Each choice impacts the final look, feel, and
            performance of your packaging.
          </p>
        </div>
      </section>

      {/* =======================================================
          MOBILE / TABLET STICKY HORIZONTAL CATEGORY BAR (< xl)
          ======================================================= */}
      <div className="sticky top-18 z-30 w-full border-b border-white/10 bg-[#131312]/95 shadow-sm backdrop-blur-md xl:hidden">
        <div
          role="tablist"
          aria-label="Packaging option categories"
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-4 no-scrollbar"
        >
          {OPTIONS_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon];
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(cat.id)}
                className={`snap-start inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "border-white bg-white text-black shadow-md"
                    : "border-white/10 bg-[#1A1A18] text-neutral-200 hover:bg-[#222220]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =======================================================
          MAIN CONTENT: STICKY LEFT SIDEBAR + 2-COLUMN GRID
          ======================================================= */}
      <section className="bg-[#131312] pb-24">
        <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8 xl:pt-16">
          <div className="flex flex-col gap-8 xl:flex-row">
            {/* Desktop Sticky Left Sidebar (>= xl) */}
            <aside className="hidden w-64 shrink-0 xl:block">
              <div className="sticky top-24 space-y-2">
                {OPTIONS_CATEGORIES.map((cat) => {
                  const Icon = ICON_MAP[cat.icon];
                  const isSelected = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedId(cat.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? "bg-white text-black shadow-lg shadow-white/10"
                          : "bg-[#1A1A18] text-neutral-200 hover:bg-[#222220] border border-white/10"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right 2-Column Option Cards Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-2">
                {activeCategory.items.map((item) => (
                  <div
                    key={`${activeCategory.id}-${item.name}`}
                    className="group bg-[#1A1A18] rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-all hover:shadow-xl hover:shadow-black/40"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#131312]">
                      <OptionCardVisual
                        name={item.name}
                        category={activeCategory.name}
                        accent={item.accent}
                        image={item.image}
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="text-base font-semibold text-white mb-2">
                        {item.name}
                      </h3>
                      <p className="text-sm text-neutral-400 leading-relaxed">
                        {item.desc}
                      </p>

                      {/* Optional Spec Boxes & Tags (shown on Paperboard type) */}
                      {(item.weight || item.finish || item.tags) && (
                        <div className="mt-6 space-y-4">
                          {(item.weight || item.finish) && (
                            <div className="grid grid-cols-2 gap-3">
                              {item.weight && (
                                <div className="p-2.5 bg-[#131312] rounded-lg border border-white/10">
                                  <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                                    WEIGHT
                                  </div>
                                  <div className="mt-0.5 text-xs font-semibold text-white">
                                    {item.weight}
                                  </div>
                                </div>
                              )}
                              {item.finish && (
                                <div className="p-2.5 bg-[#131312] rounded-lg border border-white/10">
                                  <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                                    FINISH
                                  </div>
                                  <div className="mt-0.5 text-xs font-semibold text-white">
                                    {item.finish}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          {item.tags && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-1 bg-white text-black text-[10px] rounded-full font-bold tracking-tight uppercase"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          BOTTOM CTA BANNER
          ======================================================= */}
      <section className="relative py-24 bg-[#131312] text-white overflow-hidden px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(72.35% 197.74% at 70% 50%, rgba(255,255,255,0.07) 0%, transparent 50%), radial-gradient(72.35% 197.74% at 30% 50%, rgba(255,255,255,0.07) 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-[1.1]">
            Ready to Create Premium Packaging?
          </h2>
          <p className="text-lg sm:text-xl text-neutral-400 mb-12 max-w-2xl mx-auto">
            Get an instant quote and see how we can elevate your brand with
            custom packaging solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 rounded-xl h-12 sm:h-14 px-8 text-sm font-semibold shadow-lg transition-colors"
            >
              Get Instant Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 rounded-xl h-12 sm:h-14 px-8 text-sm font-semibold transition-colors"
            >
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
