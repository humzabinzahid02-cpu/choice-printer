"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Box,
  Cpu,
  PackageCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { InteractiveIndustriesCanvas } from "@/components/InteractiveIndustriesCanvas";
import { BRAND } from "@/lib/site-data";

const INDUSTRIES = [
  {
    id: "textiles",
    name: "Home Textiles & Bedding",
    icon: BedDouble,
    accent: "#53A4CF",
    desc: "Belly bands, pillowcase sleeves, duvet insert cards, and rigid export cartons engineered for global retail chains.",
    formats: ["Belly Bands", "Insert Cards", "Window Cartons"],
    spec: "350–450gsm SBS / Duplex · Anti-scuff Matte",
    productSlug: "textile-home-packaging",
  },
  {
    id: "apparel",
    name: "Apparel & Streetwear",
    icon: Shirt,
    accent: "#DA5B9B",
    desc: "Heavyweight hang tags, woven care labels, size stickers, and E-flute D2C mailer boxes built for fashion brands.",
    formats: ["700gsm Hang Tags", "E-Flute Mailers", "Care Labels"],
    spec: "600–700gsm Black Card · Hot Foil & Eyelets",
    productSlug: "garment-packaging",
  },
  {
    id: "luxury",
    name: "Luxury & Cosmetics",
    icon: Sparkles,
    accent: "#F3D573",
    desc: "Magnetic rigid boxes, velvet/EVA inserts, metallic foil stamping, and embossed fragrance cartons.",
    formats: ["Magnetic Rigid", "Shoulder Boxes", "EVA Inserts"],
    spec: "1200–1500gsm Kappa · Soft-Touch & Foil",
    productSlug: "luxury-packaging",
  },
  {
    id: "fmcg",
    name: "FMCG & Food Retail",
    icon: ShoppingBag,
    accent: "#53A4CF",
    desc: "Food-safe paperboard cartons, shelf-ready PDQ trays, and high-speed waterproof roll labels.",
    formats: ["SRP Cartons", "PDQ Trays", "BOPP Roll Labels"],
    spec: "300–400gsm Virgin SBS · Aqueous Barrier",
    productSlug: "retail-display-packaging",
  },
  {
    id: "ecommerce",
    name: "E-Commerce & Subscription",
    icon: PackageCheck,
    accent: "#DA5B9B",
    desc: "Custom-printed corrugated mailers, void-fill dividers, and branded unboxing collateral.",
    formats: ["Self-Lock Mailers", "Fluted Dividers", "Thank-You Cards"],
    spec: "E-Flute / B-Flute · Inside & Outside Print",
    productSlug: "custom-packaging",
  },
  {
    id: "electronics",
    name: "Electronics & Hardware",
    icon: Cpu,
    accent: "#F3D573",
    desc: "High-crush-strength rigid boxes, hanging blister cards, and precision technical manuals.",
    formats: ["Blister Cards", "Rigid Kits", "User Manuals"],
    spec: "High-ECT Corrugated · Precision Die-Cut",
    productSlug: "custom-packaging",
  },
];

export default function IndustriesPage() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleIndustries =
    selectedId === "all"
      ? INDUSTRIES
      : INDUSTRIES.filter((ind) => ind.id === selectedId);

  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Interactive Hero with Kinetic CMYK Canvas */}
      <section className="relative flex min-h-[540px] items-center justify-center bg-[#131312] overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0">
          <InteractiveIndustriesCanvas />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1A1A18]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#F3D573] backdrop-blur-md">
            <Box className="h-3.5 w-3.5" />
            Sectors We Serve · Move Cursor to Interact
          </span>

          <h1 className="gradient-text-animate gradient-text-animate-auto mt-5 text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.025em] leading-[1.08]">
            Packaging Built for Every Industry
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-neutral-300 leading-relaxed">
            {BRAND.name} engineers board grades, adhesives, and finishing lines
            for the exact retail, compliance, and shipping demands of your
            sector.
          </p>

          {/* Interactive Sector Filter Pills */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedId === "all"
                  ? "bg-white text-black shadow-lg"
                  : "border border-white/15 bg-[#1A1A18]/80 text-neutral-300 hover:bg-white/10 backdrop-blur-md"
              }`}
            >
              All Sectors
            </button>
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedId(ind.id)}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedId === ind.id
                    ? "bg-white text-black shadow-lg"
                    : "border border-white/15 bg-[#1A1A18]/80 text-neutral-300 hover:bg-white/10 backdrop-blur-md"
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>

          {/* Export Metrics Strip */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { val: "15+ Yrs", label: "Packaging Experience" },
              { val: "12", label: "Core Presses & Lines" },
              { val: "OEKO-TEX®", label: "Standard 100 Certified" },
              { val: "FSC®", label: "Chain-of-Custody" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/10 bg-[#1A1A18]/75 backdrop-blur-md px-4 py-3"
              >
                <div className="text-lg font-bold text-white">{m.val}</div>
                <div className="text-[11px] uppercase tracking-wider text-neutral-400">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rich Industry Cards Grid */}
      <section className="bg-[#131312] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleIndustries.map((ind, idx) => (
            <div
              key={ind.id}
              data-sr=""
              style={{ "--sr-d": `${(idx % 3) * 90}ms` } as React.CSSProperties}
              className="group relative rounded-3xl border border-white/10 bg-[#1A1A18] p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 overflow-hidden"
            >
              {/* Subtle top-right CMYK hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                style={{ backgroundColor: ind.accent }}
              />

              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                    <ind.icon className="h-5 w-5" />
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: ind.accent }}
                  />
                </div>

                <h2 className="mt-6 text-xl font-semibold text-white">
                  {ind.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                  {ind.desc}
                </p>

                {/* Format Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {ind.formats.map((fmt) => (
                    <span
                      key={fmt}
                      className="rounded-full border border-white/10 bg-[#131312] px-3 py-1 text-xs text-neutral-300"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>

                {/* Recommended Spec */}
                <p className="mt-4 text-xs font-medium text-neutral-500">
                  Typical Spec: <span className="text-neutral-300">{ind.spec}</span>
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <Link
                  href={`/products/${ind.productSlug}`}
                  className="text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
                >
                  View Products →
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
                >
                  Get Quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
