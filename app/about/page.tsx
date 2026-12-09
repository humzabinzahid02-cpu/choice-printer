import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Layers, Palette, ShieldCheck } from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import {
  BRAND,
  CEO_MESSAGE,
  EXECUTIVE_SUMMARY,
  MISSION_VISION_VALUES,
  TRUSTED_BRANDS,
} from "@/lib/site-data";

const FLOATING_THUMBS = [
  { src: "/images/textile-home.jpg", pos: "left-12 top-28 h-20 w-20" },
  { src: "/images/garment.jpg", pos: "left-24 top-1/2 -translate-y-1/2 h-24 w-24" },
  { src: "/images/luxury.jpg", pos: "left-14 bottom-24 h-16 w-16" },
  { src: "/images/labels.jpg", pos: "right-14 top-28 h-16 w-16" },
  { src: "/images/textile-home.jpg", pos: "right-24 top-1/2 -translate-y-1/2 h-24 w-24" },
  { src: "/images/luxury.jpg", pos: "right-12 bottom-24 h-20 w-20" },
];

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Section 1: Hero */}
      <section className="relative min-h-[min(640px,calc(100vh-72px))] flex items-center justify-center bg-[#131312] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <svg
          viewBox="0 0 240 240"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] opacity-15"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="120" cy="120" r="108" stroke="#53A4CF" strokeWidth="1" pathLength="1" className="animate-draw-line" />
          <circle cx="120" cy="120" r="82" stroke="#DA5B9B" strokeWidth="1" pathLength="1" className="animate-draw-line" />
        </svg>

        {FLOATING_THUMBS.map((t, i) => (
          <div
            key={i}
            className={`hidden lg:flex absolute ${t.pos} rounded-full overflow-hidden border border-white/20 shadow-2xl`}
          >
            <Image
              src={t.src}
              alt="Choice Printer packaging sample"
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>
        ))}

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="gradient-text-animate gradient-text-animate-auto text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            About {BRAND.name}
          </h1>
          <p className="mt-6 text-lg text-neutral-300 leading-relaxed">
            {BRAND.slogan} — over 15 years of integrated printing and packaging
            excellence for Pakistan&apos;s leading textile and pharmaceutical
            brands.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
            >
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Our Story (2-column split) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div
            data-sr-wait=""
            className="order-2 lg:order-1 relative min-h-[460px] lg:min-h-[580px] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A18]"
          >
            <Image
              src="/images/textile-home.jpg"
              alt="Choice Printer Story"
              fill
              sizes="(max-width: 1024px) 100vw, 552px"
              className="object-cover"
            />
          </div>

          <div
            data-sr-wait=""
            style={{ "--sr-d": "120ms" } as React.CSSProperties}
            className="order-1 lg:order-2 flex flex-col justify-center space-y-6"
          >
            <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight">
              Executive Summary
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed">
              {EXECUTIVE_SUMMARY.summary}
            </p>
            <p className="text-base text-neutral-400 leading-relaxed">
              Registered with FBR since {BRAND.established} in Faisalabad, our
              facility combines CTP prepress, multi-color sheetfed offset presses,
              die-cutting, pasting, paper folding, twill tape weaving, and flexo
              label production under one roof.
            </p>
            <div className="pt-4">
              <h3 className="text-xl font-semibold text-white">
                Our Core Values
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {MISSION_VISION_VALUES.coreValues.map((val) => (
                  <span
                    key={val}
                    className="rounded-full border border-white/15 bg-[#1A1A18] px-3.5 py-1.5 text-xs font-medium text-neutral-200"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight text-center">
            Our Mission &amp; Vision
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div
              data-sr-wait=""
              className="rounded-3xl border border-white/10 bg-[#1A1A18] p-12 space-y-5"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">Our Mission</h3>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                {MISSION_VISION_VALUES.mission}
              </p>
            </div>

            <div
              data-sr-wait=""
              style={{ "--sr-d": "120ms" } as React.CSSProperties}
              className="rounded-3xl border border-white/10 bg-[#1A1A18] p-12 space-y-5"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">Our Vision</h3>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                {MISSION_VISION_VALUES.vision}
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/facility"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
            >
              View Company Profile <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Message From C.E.O */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight text-center mb-12">
            Message From C.E.O
          </h2>

          <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 sm:p-12 space-y-6 mb-16">
            <blockquote className="text-lg sm:text-xl font-medium text-white leading-relaxed">
              &ldquo;{CEO_MESSAGE.quote}&rdquo;
            </blockquote>
            {CEO_MESSAGE.paragraphs.map((p) => (
              <p key={p} className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                {p}
              </p>
            ))}
            <div className="pt-4">
              <p className="text-base font-bold text-white">{CEO_MESSAGE.name}</p>
              <p className="text-xs uppercase tracking-wider text-[#53A4CF]">
                {CEO_MESSAGE.title}
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Expert Teams
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Palette,
                title: "Design Team",
                desc: "CAD structural engineers and prepress specialists crafting custom dielines and 3D proofs.",
              },
              {
                icon: Layers,
                title: "Production Team",
                desc: "Master offset press operators, foil-stamping technicians, and automated finishing crews.",
              },
              {
                icon: ShieldCheck,
                title: "Quality Control",
                desc: "Dedicated QA inspectors checking GSM, ink density, barcode legibility, and crush strength.",
              },
            ].map((team) => (
              <div
                key={team.title}
                className="rounded-2xl border border-white/10 bg-[#1A1A18] p-6 text-center space-y-3"
              >
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black">
                  <team.icon className="h-5 w-5" />
                </div>
                <h4 className="text-lg font-semibold text-white">{team.title}</h4>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {team.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: State-of-the-Art Facility */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight text-center mb-12">
            State-of-the-Art Facility
          </h2>

          <div className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A18] flex items-end">
            <Image
              src="/images/luxury.jpg"
              alt="22,500 sq ft Production Facility"
              fill
              sizes="1152px"
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131312] via-transparent to-transparent" />
            <div className="relative z-10 p-8 sm:p-12">
              <h3 className="text-3xl font-bold text-white">
                22,500 sq ft Production Facility
              </h3>
              <p className="mt-2 text-sm text-neutral-300 max-w-xl">
                Climate-controlled prepress, multi-color offset printing,
                lamination, die-cutting, and export palletization in Faisalabad.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: "/images/textile-home.jpg", label: "Prepress & CTP" },
              { img: "/images/garment.jpg", label: "Offset & Foil Finishing" },
              { img: "/images/labels.jpg", label: "Die-Cutting & QC" },
            ].map((card) => (
              <div
                key={card.label}
                className="relative h-[327px] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A18] flex items-end"
              >
                <Image
                  src={card.img}
                  alt={card.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 370px"
                  className="object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131312] via-transparent to-transparent" />
                <span className="relative z-10 p-6 text-lg font-semibold text-white">
                  {card.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/facility"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
            >
              View Our Facility <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Trusted by 500+ Leading Brands */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight text-center">
            Trusted by 500+ Leading Brands
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "UK & EU High-Street Retail",
                desc: "Export-compliant belly bands, insert cards, and shelf-ready cartons.",
              },
              {
                name: "Global Home Textile Mills",
                desc: "Color-accurate bedding & towel packaging matched to physical fabric swatches.",
              },
              {
                name: "Luxury & D2C Labels",
                desc: "Magnetic rigid boxes, foil-stamped hang tags, and custom mailers.",
              },
            ].map((feat) => (
              <div
                key={feat.name}
                className="rounded-3xl border border-white/10 bg-[#1A1A18] p-10 text-center space-y-3"
              >
                <h3 className="text-xl font-bold text-white">{feat.name}</h3>
                <p className="text-sm text-neutral-400">{feat.desc}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-16 text-xl font-semibold text-white text-center">
            And Many More Industry Leaders
          </h3>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {TRUSTED_BRANDS.map((brand) => (
              <div
                key={brand}
                className="min-h-[88px] rounded-2xl border border-white/10 bg-[#1A1A18] p-6 flex items-center justify-center text-center text-sm font-semibold text-neutral-200"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}
