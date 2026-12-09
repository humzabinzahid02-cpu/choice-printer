import {
  CheckCircle2,
  Compass,
  Globe,
  Layers,
  Palette,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import {
  BRAND,
  SERVICES_FEATURES,
  SERVICES_PRODUCTS_LIST,
  TRUSTED_BRANDS,
} from "@/lib/site-data";

const HERO_ICONS = [
  { Icon: Compass, pos: "left-12 top-32" },
  { Icon: Palette, pos: "left-24 top-1/2 -translate-y-1/2" },
  { Icon: Printer, pos: "left-14 bottom-28" },
  { Icon: Layers, pos: "right-14 top-32" },
  { Icon: ShieldCheck, pos: "right-24 top-1/2 -translate-y-1/2" },
  { Icon: Globe, pos: "right-12 bottom-28" },
];

const SERVICES = [
  {
    icon: Compass,
    title: "Structural CAD Engineering",
    desc: "Custom dielines, tolerance engineering, and physical white-dummy prototyping before plates are made.",
    bullets: ["3D digital mockups", "CAD-cut physical samples", "Sheet nesting optimization"],
  },
  {
    icon: Palette,
    title: "Prepress & Color Management",
    desc: "ICC profiling, Pantone ink mixing, and calibrated press proofs for repeatable brand accuracy.",
    bullets: ["Spectrophotometer targeting", "Physical swatch matching", "PDF/X-4 prepress checks"],
  },
  {
    icon: Printer,
    title: "Offset & Flexo Printing",
    desc: "High-speed multi-color sheetfed offset presses for sharp halftones, solids, and metallic inks.",
    bullets: ["CMYK + 2 Spot Pantones", "Inline aqueous coating", "Short & high-volume runs"],
  },
  {
    icon: Layers,
    title: "Specialty Post-Press Finishing",
    desc: "Soft-touch lamination, raised Spot UV, hot foil stamping, embossing, and window patching.",
    bullets: ["Anti-scuff matte films", "Multi-level brass embossing", "PET & PLA clear windows"],
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance & Compliance",
    desc: "Inline color and structural inspection backed by FSC® Chain-of-Custody and OEKO-TEX® Standard 100 documentation.",
    bullets: ["GSM & structural tolerancing", "Barcode sticker verification", "FSC® & OEKO-TEX® 100 compliant"],
  },
  {
    icon: Globe,
    title: "Global Export & Logistics",
    desc: "Moisture-barrier export wrapping, palletization, and direct UK, EU, and USA freight coordination.",
    bullets: ["ISPM-15 export pallets", "Consolidated air & sea", "Scheduled call-off stock"],
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Hero */}
      <section className="relative min-h-[min(640px,calc(100vh-72px))] flex items-center justify-center bg-[#131312] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {HERO_ICONS.map(({ Icon, pos }, i) => (
          <div
            key={i}
            className={`hidden lg:flex absolute ${pos} size-16 items-center justify-center rounded-2xl border border-white/15 bg-[#1A1A18] text-white shadow-xl ${
              i < 3 ? "animate-svg-reveal-l" : "animate-svg-reveal-r"
            }`}
          >
            <Icon className="h-7 w-7" />
          </div>
        ))}

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-[#1A1A18] px-4 py-1.5 text-xs font-semibold text-neutral-200">
            End-to-End Solutions
          </span>
          <h1 className="gradient-text-animate gradient-text-animate-auto mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            360° Packaging Services
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400">
            From CAD structural design to global export logistics, {BRAND.name}{" "}
            delivers complete print and packaging execution under one roof.
          </p>
        </div>
      </section>

      {/* Brand Marquee */}
      <section className="h-[130px] flex items-center bg-[#131312] overflow-hidden">
        <div className="mx-auto max-w-7xl w-full brand-marquee-edge-fade overflow-hidden">
          <div className="brand-marquee-track flex w-max items-center gap-14 hover:[animation-play-state:paused]">
            {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((b, i) => (
              <span
                key={`${b}-${i}`}
                className="text-lg font-semibold text-neutral-400 whitespace-nowrap"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Services Grid (3 columns) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((svc, idx) => (
            <div
              key={svc.title}
              data-sr-wait=""
              style={{ "--sr-d": `${(idx % 3) * 100}ms` } as React.CSSProperties}
              className="rounded-3xl border border-white/10 bg-[#1A1A18] p-10 space-y-5"
            >
              <div className="inline-flex size-20 items-center justify-center rounded-2xl bg-white text-black">
                <svc.icon className="h-9 w-9" />
              </div>
              <h3 className="text-2xl font-bold text-white">{svc.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {svc.desc}
              </p>
              <ul className="space-y-2.5 pt-2">
                {svc.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-xs text-neutral-300">
                    <CheckCircle2 className="h-4 w-4 text-[#53A4CF] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Specialization — Key Features & Product Capabilities */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 sm:p-10 space-y-6">
            <div>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-[#131312] px-3.5 py-1 text-xs font-semibold text-[#53A4CF]">
                Textile &amp; Pharmaceuticals Specialization
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white">
                Key Printing &amp; Finishing Features
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES_FEATURES.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-neutral-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#53A4CF] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 sm:p-10 space-y-6">
            <div>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-[#131312] px-3.5 py-1 text-xs font-semibold text-[#DA5B9B]">
                Our Product Scope
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white">
                Textile &amp; Pharmaceutical Products
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES_PRODUCTS_LIST.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-[#131312] px-3.5 py-1.5 text-xs font-medium text-neutral-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}
