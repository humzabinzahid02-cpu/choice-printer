"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { OptionCardVisual } from "@/components/OptionCardVisual";
import { OPTIONS_CATEGORIES } from "@/lib/options-data";
import type { ProductCategory } from "@/lib/site-data";

const CUSTOMIZATION_TABS = [
  "Paperboard type",
  "Coating type",
  "Lamination type",
  "Premium finishes type",
  "Printing",
];

export function ProductDetailClient({ product }: { product: ProductCategory }) {
  const [activeTab, setActiveTab] = useState(CUSTOMIZATION_TABS[0]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeCategory =
    OPTIONS_CATEGORIES.find((c) => c.name === activeTab) ??
    OPTIONS_CATEGORIES[0];

  const displayFaqs =
    product.faqs.length >= 4
      ? product.faqs
      : [
          ...product.faqs,
          {
            q: "Can Choice Printer export directly to UK, EU, or US warehouses?",
            a: "Yes. We provide ISPM-15 export palletization, moisture-barrier wrapping, and air or sea freight delivery worldwide.",
          },
        ].slice(0, 4);

  return (
    <>
      {/* Section 7: Customization Options (5 interactive filter tabs + 3-col grid) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-white">
              Customization Options
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Select boards, protective coatings, laminations, and specialty
              finishes for {product.title}.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {CUSTOMIZATION_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-white text-black"
                    : "border border-white/15 bg-[#1A1A18] text-neutral-300 hover:bg-[#222220]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCategory.items.slice(0, 6).map((item) => (
              <div
                key={item.name}
                className="group rounded-2xl border border-white/10 bg-[#1A1A18] overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-[#131312] overflow-hidden">
                  <OptionCardVisual
                    name={item.name}
                    category={activeCategory.name}
                    accent={item.accent}
                    image={item.image}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>

                  {(item.weight || item.finish) && (
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {item.weight && (
                        <div className="rounded border border-white/10 bg-[#131312] p-2">
                          <div className="text-[10px] text-neutral-500">WEIGHT</div>
                          <div className="text-xs font-semibold text-white">
                            {item.weight}
                          </div>
                        </div>
                      )}
                      {item.finish && (
                        <div className="rounded border border-white/10 bg-[#131312] p-2">
                          <div className="text-[10px] text-neutral-500">FINISH</div>
                          <div className="text-xs font-semibold text-white">
                            {item.finish}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase text-black"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/options"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#53A4CF] transition-colors"
            >
              Open full options library <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 8: FAQ (2-column split: Left H2 + subtitle, Right 4 accordions) */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Everything you need to know about ordering {product.title} from
              Choice Printer.
            </p>
          </div>

          <div className="space-y-3">
            {displayFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-white/10 bg-[#1A1A18] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left text-base font-semibold text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-neutral-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-neutral-400">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
