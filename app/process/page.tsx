import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { BRAND } from "@/lib/site-data";

const STEPS = [
  {
    num: "01",
    title: "Inquiry & Consultation",
    desc: "Share your product dimensions, target order volume, board preferences, and export destination with our packaging specialists.",
    checks: ["Product geometry review", "Material & finish recommendation", "Target timeline alignment"],
  },
  {
    num: "02",
    title: "Quotation & Proposal",
    desc: "Receive a clear, itemized quotation within 24 hours detailing unit pricing, tooling, and air or sea freight options.",
    checks: ["Transparent volume tiers", "CAD dieline included", "Freight & Incoterm options"],
  },
  {
    num: "03",
    title: "Sampling & Approval",
    desc: "Verify structural fit and print accuracy with 3D digital proofs and physical white-dummy or wet-proof samples.",
    checks: ["3D digital mockup", "Physical CAD-cut sample", "Pantone shade sign-off"],
  },
  {
    num: "04",
    title: "Production",
    desc: "Your packaging moves through CTP prepress, multi-color offset printing, lamination, foil stamping, die-cutting, and gluing.",
    checks: ["Spectrophotometer ink control", "Inline die-cut inspection", "ISO 9001 batch sign-off"],
  },
  {
    num: "05",
    title: "Delivery & Support",
    desc: "Finished cartons are moisture-wrapped, palletized, and dispatched directly to your factory or global fulfillment center.",
    checks: ["Export-grade palletization", "Full customs documentation", "Dedicated account support"],
  },
];

const TIMELINE = [
  { duration: "Day 1", stage: "Inquiry & Brief", note: "Specs & dimensions reviewed" },
  { duration: "24 Hours", stage: "Quote & Dieline", note: "Itemized proposal issued" },
  { duration: "3–5 Days", stage: "Sampling", note: "Physical prototype approved" },
  { duration: "10–14 Days", stage: "Production", note: "Offset print & finishing" },
  { duration: "On Schedule", stage: "Global Delivery", note: "Air or sea freight" },
];

export default function ProcessPage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Hero */}
      <section className="relative min-h-[min(600px,calc(100vh-72px))] flex items-center justify-center py-24 sm:py-32 bg-[#131312] px-4 sm:px-6 lg:px-8 overflow-hidden">
        <svg
          viewBox="0 0 800 120"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-6 w-full max-w-4xl opacity-25"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 60 C180 10, 320 110, 480 60 C600 20, 700 90, 780 50"
            stroke="#53A4CF"
            strokeWidth="2"
            pathLength="1"
            className="animate-draw-line"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="gradient-text-animate gradient-text-animate-auto text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            Our Process
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400">
            How {BRAND.name} takes your custom packaging from initial concept to
            global delivery in five predictable steps.
          </p>
          <div className="mt-10">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
            >
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: 5-Step Vertical Flow */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-16">
          {STEPS.map((step, idx) => (
            <div
              key={step.num}
              data-sr-wait=""
              style={{ "--sr-d": `${idx * 60}ms` } as React.CSSProperties}
              className="flex flex-col md:flex-row gap-8 items-start md:items-center rounded-3xl border border-white/10 bg-[#1A1A18] p-8 sm:p-10"
            >
              <div className="flex items-center gap-5 shrink-0">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white text-black text-3xl font-bold">
                  {step.num}
                </div>
                <ArrowRight className="hidden md:block h-6 w-6 text-neutral-500" />
              </div>

              <div className="flex-1 space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {step.title}
                </h2>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                  {step.desc}
                </p>
                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2">
                  {step.checks.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#53A4CF]" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Typical Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Typical Timeline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
            {TIMELINE.map((t) => (
              <div
                key={t.stage}
                className="rounded-xl border border-white/10 bg-[#1A1A18] p-6 text-center space-y-2"
              >
                <div className="text-xs font-bold uppercase tracking-widest text-[#53A4CF]">
                  {t.duration}
                </div>
                <div className="text-lg font-bold text-white">{t.stage}</div>
                <div className="text-xs text-neutral-400">{t.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}
