import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Factory } from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { BRAND, EXECUTIVE_SUMMARY, MACHINERY_LIST } from "@/lib/site-data";

export default function FacilityPage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Hero */}
      <section className="relative min-h-[min(600px,calc(100vh-72px))] flex items-center justify-center py-24 sm:py-32 bg-[#131312] px-4 sm:px-6 lg:px-8 overflow-hidden">
        <svg
          viewBox="0 0 600 180"
          className="pointer-events-none absolute right-0 bottom-0 w-[480px] opacity-20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 150 L160 40 L310 120 L460 30 L580 95"
            stroke="#F3D573"
            strokeWidth="2"
            pathLength="1"
            className="animate-draw-line"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="gradient-text-animate gradient-text-animate-auto text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            Our Facility
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400">
            {EXECUTIVE_SUMMARY.summary}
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

      {/* Section 2: Manufacturing Capabilities */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-[#1A1A18] px-4 py-1.5 text-xs font-semibold text-neutral-200">
              State-of-the-Art Facility
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-white">
              Our Manufacturing Capabilities
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              High-speed Amsky CTP prepress, Heidelberg Speedmaster &amp; Roland
              offset presses, flexo label lines, and automated finishing.
            </p>
          </div>

          {/* 1. Asymmetric Photo Grid (lg:grid-cols-3) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            <div className="lg:col-span-2 relative h-[360px] lg:h-[508px] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A18]">
              <Image
                src="/images/luxury.jpg"
                alt="Main Offset & Rigid Production Floor"
                fill
                sizes="(max-width: 1024px) 100vw, 803px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="relative h-[242px] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A18]">
                <Image
                  src="/images/textile-home.jpg"
                  alt="Textile Packaging Line"
                  fill
                  sizes="(max-width: 1024px) 100vw, 389px"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[242px] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A18]">
                <Image
                  src="/images/labels.jpg"
                  alt="Labels & Foil Stamping Line"
                  fill
                  sizes="(max-width: 1024px) 100vw, 389px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 2. 2-Column Feature Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {[
              {
                icon: Factory,
                title: "Production Facility",
                bullets: [
                  "Located at Chak # 123, JB, Ali Road School Wali Gali, Sidhupura, Faisalabad",
                  "Dedicated Textile & Pharmaceutical packaging production bays",
                  "FSC® Chain-of-Custody (SGSHK-COC-430102) certified workflows",
                  "OEKO-TEX® Standard 100 certified labels, tapes & ribbons",
                ],
              },
              {
                icon: Cpu,
                title: "Prepress, Offset & Finishing",
                bullets: [
                  "Amsky CTP imaging & multi-color Heidelberg Speedmaster / Roland Favorit presses",
                  "Flexo label printing & automated label cutting lines",
                  "Die-cutting, side-seam pasting, and Z/U-fold leaflet folding",
                  "Twill tape weaving & OPOS precision cutting",
                ],
              },
            ].map((card) => (
              <div
                key={card.title}
                data-sr-wait=""
                className="rounded-[24px] border border-white/10 bg-[#1A1A18] p-8 sm:p-12 space-y-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                  <card.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                <ul className="space-y-3">
                  {card.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-neutral-300">
                      <CheckCircle2 className="h-4 w-4 text-[#53A4CF] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 3. 4-Column Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { val: "12", label: "Core Production Machines" },
              { val: "15+ Yrs", label: "Packaging Industry Experience" },
              { val: "FSC®", label: "Chain-of-Custody Certified" },
              { val: "Since 2001", label: "FBR Registered Press" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#1A1A18] p-8 text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold text-white">
                  {stat.val}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-neutral-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* 3b. Official List of Machinery (12 Machines) */}
          <div className="mb-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-[#1A1A18] px-4 py-1.5 text-xs font-semibold text-neutral-200">
                Installed Equipment
              </span>
              <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
                List of Machinery
              </h3>
              <p className="mt-3 text-sm text-neutral-400">
                Our Faisalabad plant operates these 12 specialized prepress,
                offset, flexo, and post-press machines.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MACHINERY_LIST.map((m, idx) => (
                <div
                  key={m.number}
                  data-sr-wait=""
                  style={{ "--sr-d": `${(idx % 3) * 80}ms` } as React.CSSProperties}
                  className="rounded-2xl border border-white/10 bg-[#1A1A18] p-6 flex items-start gap-4"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-black text-xs font-bold">
                    {m.number}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {m.name}
                    </h4>
                    <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                      {m.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. 6-Photo Gallery ("Inside Our Facility") */}
          <h3 className="text-3xl font-bold text-white text-center mb-10">
            Inside Our Facility
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: "/images/textile-home.jpg", caption: "Sheetfed Offset Pressroom" },
              { src: "/images/garment.jpg", caption: "Apparel & Hang Tag Finishing" },
              { src: "/images/luxury.jpg", caption: "Rigid Box & Foil Line" },
              { src: "/images/labels.jpg", caption: "Rotary Label & Sticker Unit" },
              { src: "/images/textile-home.jpg", caption: "CAD Structural Prototyping" },
              { src: "/images/luxury.jpg", caption: "Export QC & Palletization" },
            ].map((item) => (
              <div
                key={item.caption}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#1A1A18] flex items-end"
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 357px"
                  className="object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131312] via-transparent to-transparent" />
                <span className="relative z-10 p-5 text-sm font-semibold text-white">
                  {item.caption}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
            >
              Schedule a Facility Tour <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}
