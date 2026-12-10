import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Globe,
  Headphones,
  Layers,
  Leaf,
  Palette,
  Recycle,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import { ProductVisual } from "@/components/ProductVisual";
import { ClientCarousel } from "@/components/ClientCarousel";
import {
  BRAND,
  CERTIFICATIONS,
  FBR_REGISTRATION,
  PROCESS_STEPS,
  PRODUCT_CATEGORIES,
} from "@/lib/site-data";

export default function HomePage() {
  const featuredProducts = PRODUCT_CATEGORIES.slice(0, 6);

  return (
    <div id="top" className="w-full overflow-x-hidden">
      {/* =======================================================
          SECTION 0: HERO
          ======================================================= */}
      <section className="relative -mt-18 flex min-h-[580px] sm:min-h-[min(712px,100vh)] items-center justify-center bg-[#131312] overflow-hidden px-4 sm:px-6 lg:px-8 pt-28 pb-12 sm:pt-32 sm:pb-16">
        {/* Background Printing Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
        >
          <source src="/videos/hero-printing.mp4" type="video/mp4" />
        </video>

        {/* Matte-black gradient scrim for crisp foreground text readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#131312]/65 via-[#131312]/40 to-[#131312]"
        />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#161615]/90 px-4 py-1.5 text-xs font-medium text-neutral-200 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#0F5A45]" />
            {BRAND.tagline}
          </div>

          <h1 className="mt-7 text-4xl sm:text-6xl lg:text-[84px] font-bold tracking-[-0.03em] leading-[1.05] text-white">
            Your Best Solution for Custom{" "}
            <span className="relative inline-flex items-center">
              <span className="gradient-text-animate gradient-text-animate--packaging-at-rest">
                Packaging
              </span>
              {/* 3 CMYK Circles accent (matching colourclubprinters.com) */}
              <span
                className="relative ml-2 sm:ml-3 -mt-5 sm:-mt-8 inline-block h-7 w-7 sm:h-11 sm:w-11 shrink-0"
                aria-hidden="true"
              >
                <span className="absolute left-0 top-1.5 sm:top-2 h-3.5 w-3.5 sm:h-5 sm:w-5 rounded-full bg-[#53A4CF]" />
                <span className="absolute right-0.5 top-0 h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full bg-[#F3D573]" />
                <span className="absolute right-0 bottom-0 h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 rounded-full bg-[#DA5B9B]" />
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-neutral-400 leading-relaxed">
            {BRAND.name} engineers FSC®-certified folding cartons, luxury rigid
            boxes, textile sleeves, pharmaceutical cartons, and commercial offset
            print for leading brands.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/quote"
              className="btn-cmyk-accent inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-black transition-all duration-200 hover:scale-[1.02]"
            >
              Get Instant Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#141413] px-8 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 1: TRUSTED BY LEADING BRANDS
          ======================================================= */}
      <section className="bg-[#131312] py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="gradient-text-animate text-3xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.025em]">
            Trusted by Leading Brands
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
            Supplying retail-ready packaging and print collateral to high-street
            retailers, textile exporters, and luxury labels worldwide.
          </p>

          {/* Continuous Client Logo Carousel */}
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#181816] py-8 px-4 overflow-hidden">
            <ClientCarousel />
            <p className="mt-6 text-xs font-medium uppercase tracking-widest text-neutral-500">
              Serving Leading Textile, Pharmaceutical &amp; Consumer Brands
            </p>
          </div>

          {/* 3 Value Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 text-left">
            {[
              {
                icon: Globe,
                title: "Textile & Pharma Specialization",
                desc: "Dedicated packaging lines for home textiles, garment trims, and pharmaceutical unit/master cartons & leaflets.",
                delay: "0ms",
              },
              {
                icon: Award,
                title: "Certified Authority",
                desc: "FSC® Chain-of-Custody (SGSHK-COC-430102), OEKO-TEX® Standard 100, and FBR registered since 2001.",
                delay: "120ms",
              },
              {
                icon: Headphones,
                title: "Dedicated Support",
                desc: "From CAD structural dielines to press-pass color checks, one dedicated team guides every run.",
                delay: "240ms",
              },
            ].map((item) => (
              <div
                key={item.title}
                data-sr-wait=""
                style={{ "--sr-d": item.delay } as React.CSSProperties}
                className="rounded-2xl border border-white/10 bg-[#161615] p-7 transition-colors hover:border-white/20"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 2: OUR PRODUCT RANGE (3x2 GRID)
          ======================================================= */}
      <section className="bg-[#131312] py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="gradient-text-animate text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.025em]">
              Our Product Range
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
              Comprehensive structural packaging and commercial print categories
              crafted in-house by {BRAND.name}.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, idx) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                data-sr-wait=""
                style={{ "--sr-d": `${(idx % 3) * 100}ms` } as React.CSSProperties}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#151514] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#1A1A18]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#10100F]">
                  <ProductVisual
                    slug={product.slug}
                    title={product.title}
                    image={product.image}
                    accentColor={product.accentColor}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                      {product.shortDesc}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#53A4CF] transition-colors">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="btn-cmyk-accent inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-black transition-colors"
            >
              View All 8 Categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 3: WHY CHOOSE CHOICE PRINTER
          ======================================================= */}
      <section className="bg-[#131312] py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="gradient-text-animate text-3xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.025em]">
              Over 15 years of excellence in packaging and printing
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
              Built on precision offset machinery, disciplined quality control,
              and reliable turnaround times.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Precision Quality",
                desc: "Spectrophotometer color control and multi-stage QC checks across every batch.",
                delay: "0ms",
              },
              {
                icon: Clock,
                title: "Fast Turnaround",
                desc: "Streamlined prepress-to-finishing lines keep tight retail launch schedules on track.",
                delay: "100ms",
              },
              {
                icon: Palette,
                title: "Custom Design",
                desc: "In-house CAD structural engineering, dieline prototyping, and tactile finish pairing.",
                delay: "200ms",
              },
              {
                icon: Leaf,
                title: "Eco Conscious",
                desc: "FSC-certified boards, soy-based inks, and plastic-free aqueous coatings.",
                delay: "300ms",
              },
            ].map((item) => (
              <div
                key={item.title}
                data-sr-wait=""
                style={{ "--sr-d": item.delay } as React.CSSProperties}
                className="rounded-2xl border border-white/10 bg-[#171715] p-7"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white text-black">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 4: 360° PACKAGING SOLUTIONS
          ======================================================= */}
      <section className="bg-[#131312] py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-sr-wait="" className="text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.025em] text-white">
              360° Packaging Solutions
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
              End-to-end execution under one roof—from initial CAD concept to
              global export delivery.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                title: "Design & Prototyping",
                delay: "0ms",
                bullets: [
                  "Custom CAD structural engineering & dielines",
                  "3D digital mockups & physical white samples",
                  "Prepress color separation & Pantone matching",
                ],
              },
              {
                title: "Production & Finishing",
                delay: "120ms",
                bullets: [
                  "Multi-color sheetfed offset & flexo printing",
                  "Hot foil stamping, embossing & Spot UV",
                  "Automated die-cutting, window patching & gluing",
                ],
              },
              {
                title: "Logistics & Fulfillment",
                delay: "240ms",
                bullets: [
                  "Export-grade moisture-sealed palletization",
                  "Consolidated sea & air freight coordination",
                  "Scheduled call-off stock & warehousing support",
                ],
              },
            ].map((card) => (
              <div
                key={card.title}
                data-sr-wait=""
                style={{ "--sr-d": card.delay } as React.CSSProperties}
                className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-sm p-8 transition-colors hover:border-white/20"
              >
                <h3 className="text-2xl font-semibold text-white">
                  {card.title}
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {card.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm text-neutral-300"
                    >
                      <ArrowRight className="h-4 w-4 text-[#53A4CF] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 5: PREMIUM MATERIALS & FINISHES
          ======================================================= */}
      <section className="bg-[#131312] py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="gradient-text-animate text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.025em]">
              Premium Materials &amp; Finishes
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
              Explore our curated library of substrates, tactile coatings, and
              sustainable material choices.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "Paperboard Materials",
                desc: "300–450gsm SBS Ivory, Duplex Greyback, Kraft, E-Flute corrugated, and 1500gsm rigid Kappa boards.",
                href: "/options?category=Paperboard+type",
                delay: "0ms",
              },
              {
                icon: Sparkles,
                title: "Premium Finishes",
                desc: "Soft-touch matte lamination, raised Spot UV, metallic hot foil stamping, and blind embossing.",
                href: "/options?category=Coating+%26+Finishes",
                delay: "120ms",
              },
              {
                icon: Recycle,
                title: "Sustainable Options",
                desc: "FSC-certified virgin pulp, 100% recycled fiber, soy-based inks, and plastic-free barriers.",
                href: "/sustainability",
                delay: "240ms",
              },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                data-sr-wait=""
                style={{ "--sr-d": card.delay } as React.CSSProperties}
                className="group rounded-3xl border border-white/10 bg-[#181816] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {card.desc}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#53A4CF] transition-colors">
                  Explore Options <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 6: BUILDING A GREENER FUTURE
          ======================================================= */}
      <section className="bg-[#131312] py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F5A45]/60 bg-[#0F5A45]/20 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              <Trees className="h-3.5 w-3.5" />
              Committed to Sustainability
            </span>
            <h2 className="gradient-text-animate mt-5 text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.025em]">
              Building a Greener Future
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
              Responsible forestry, low-VOC vegetable inks, and recyclable
              structural engineering built into every Choice Printer production
              run.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            {/* Left Eco Showcase Card */}
            <div
              data-sr-wait=""
              className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#141413]"
            >
              <ProductVisual
                slug="eco-friendly-packaging"
                title="Eco-Friendly Packaging"
                accentColor="#0f5a45"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-black/75 backdrop-blur-md p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    100% Repulpable
                  </p>
                  <p className="text-sm font-medium text-white">
                    Plastic-Free Structural Inserts &amp; FSC Paperboard
                  </p>
                </div>
                <Leaf className="h-6 w-6 text-emerald-400 shrink-0" />
              </div>
            </div>

            {/* Right 3 Pillars */}
            <div
              data-sr-wait=""
              style={{ "--sr-d": "120ms" } as React.CSSProperties}
              className="lg:col-span-6 space-y-6"
            >
              {[
                {
                  title: "FSC Certified",
                  desc: "Traceable fiber sourced from responsibly managed forests with full chain-of-custody documentation.",
                },
                {
                  title: "Recycled Materials",
                  desc: "High-strength post-consumer recycled kraft and greyboard options that reduce virgin pulp demand.",
                },
                {
                  title: "Carbon Neutral Goal",
                  desc: "Energy-efficient press scheduling, soy-based inks, and local waste-paper recovery programs.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#151514] p-6"
                >
                  <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}

              <Link
                href="/sustainability"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
              >
                Learn more about our sustainability efforts{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Proof of Authority — Cropped Official Certificates */}
          <div className="mt-16 rounded-3xl border border-white/10 bg-[#161615] p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#53A4CF]">
                  Proof of Authority
                </p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                  Verified Certifications &amp; Registration
                </h3>
              </div>
              <Link
                href="/legal-and-certifications"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#53A4CF] transition-colors"
              >
                View full credentials <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CERTIFICATIONS.map((cert) => (
                <Link
                  key={cert.code}
                  href="/legal-and-certifications"
                  className="group rounded-2xl border border-white/10 bg-[#1A1A18] p-5 transition-colors hover:border-white/25 flex flex-col justify-between gap-4"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-white p-2">
                    <Image
                      src={cert.image}
                      alt={cert.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#53A4CF]">{cert.code}</p>
                    <p className="mt-1 text-base font-bold text-white">{cert.name}</p>
                  </div>
                </Link>
              ))}

              <Link
                href="/legal-and-certifications"
                className="group rounded-2xl border border-white/10 bg-[#1A1A18] p-5 transition-colors hover:border-white/25 flex flex-col justify-between gap-4"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-white p-2 flex items-center justify-center">
                  <Image
                    src={FBR_REGISTRATION.image}
                    alt="FBR Tax Registration Certificate — Choice Printers"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F3D573]">
                    Reg. {FBR_REGISTRATION.registrationNo}
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    FBR Active Taxpayer &amp; Sales Tax
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 7: OUR PROCESS (5 STEPS)
          ======================================================= */}
      <section className="bg-[#131312] py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="gradient-text-animate text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.025em]">
              Our Process
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
              A transparent 5-step workflow engineered to take your packaging
              from brief to global delivery.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.num}
                data-sr-wait=""
                style={{ "--sr-d": `${idx * 80}ms` } as React.CSSProperties}
                className="rounded-2xl border border-white/10 bg-[#181816] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-bold tracking-tight text-white/25">
                    {step.num}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#53A4CF] transition-colors"
            >
              View detailed process <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 8: BOTTOM CONVERSION CTA
          ======================================================= */}
      <section className="relative bg-[#131312] py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Dual subtle radial spotlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(72.35% 197.74% at 70% 50%, rgba(255,255,255,0.07) 0%, transparent 50%), radial-gradient(72.35% 197.74% at 30% 50%, rgba(255,255,255,0.07) 0%, transparent 50%)",
          }}
        />

        <div
          data-sr-wait=""
          className="relative z-10 mx-auto max-w-3xl text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.025em] text-white">
            Ready to Create Premium Packaging?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-neutral-400">
            Partner with {BRAND.name} for custom dielines, transparent quotes,
            and export-grade printing.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/quote"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
            >
              Get Instant Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/25 bg-transparent px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
