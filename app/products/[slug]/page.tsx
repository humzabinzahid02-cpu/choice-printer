import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowRight,
  BedDouble,
  Box,
  CheckCircle2,
  Package,
  Shirt,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { HalftoneCanvas } from "@/components/HalftoneCanvas";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductVisual } from "@/components/ProductVisual";
import { BRAND, PRODUCT_CATEGORIES } from "@/lib/site-data";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((p) => ({ slug: p.slug }));
}

const REFERENCE_SIZES = [
  { label: "Small Sleeve / Tag", dims: "150 × 90 × 30 mm" },
  { label: "Standard Folding Carton", dims: "220 × 160 × 70 mm" },
  { label: "Bedding / Apparel Box", dims: "340 × 250 × 65 mm" },
  { label: "Master Retail Display", dims: "420 × 310 × 120 mm" },
];

export default function ProductCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#131312]" />}>
      <ProductCategoryContent params={params} />
    </Suspense>
  );
}

async function ProductCategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCT_CATEGORIES.find((p) => p.slug === slug);
  if (!product) notFound();

  const galleryImgs = [
    product.image ?? "/images/textile-home.jpg",
    "/images/garment.jpg",
    "/images/luxury.jpg",
    "/images/labels.jpg",
    "/images/textile-home.jpg",
    "/images/luxury.jpg",
    "/images/garment.jpg",
    "/images/labels.jpg",
    "/images/textile-home.jpg",
  ];

  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Section 1: Hero */}
      <section className="relative min-h-[min(640px,calc(100vh-72px))] flex items-center justify-center bg-[#131312] overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="absolute inset-0">
          <HalftoneCanvas />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-[#1A1A18] px-4 py-1.5 text-xs font-semibold text-neutral-200">
            {product.title}
          </span>
          <h1 className="gradient-text-animate gradient-text-animate-auto mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            {product.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400">
            {product.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Section 2: Intro Split (lg:grid-cols-2 gap-12 items-center max-w-6xl) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            data-sr-wait=""
            className="order-2 lg:order-1 relative h-[420px] lg:h-[485px] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A18]"
          >
            <ProductVisual
              slug={product.slug}
              title={product.title}
              image={product.image}
              accentColor={product.accentColor}
            />
          </div>

          <div
            data-sr-wait=""
            style={{ "--sr-d": "120ms" } as React.CSSProperties}
            className="order-1 lg:order-2 space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Engineered for Brand Impact
            </h2>
            <p className="text-base text-neutral-400 leading-relaxed">
              {product.shortDesc} Every {BRAND.name} production run undergoes
              spectrophotometer ink verification and structural crush testing.
            </p>
            <ul className="space-y-3">
              {product.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 text-sm text-neutral-300"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#53A4CF] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Product Range (3-column grid of 6 sub-cards) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Styles &amp; Formats Available
            </h2>
            <p className="mt-3 text-base text-neutral-400">
              Custom-tailored structural configurations within {product.title}.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Custom Tuck-End Cartons",
              "Die-Cut Belly Bands & Sleeves",
              "Rigid Presentation Boxes",
              "Window-Patched Retail Packs",
              "Hanging Header & Euro-Slot Cards",
              "FSC-Certified Eco Variants",
            ].map((styleName) => (
              <div
                key={styleName}
                className="rounded-[10px] border border-white/10 bg-[#1A1A18] p-6"
              >
                <h3 className="text-lg font-semibold text-white">
                  {styleName}
                </h3>
                <p className="mt-2 text-sm text-neutral-400">
                  Precision cut and creased to your product dimensions with full
                  CMYK + Pantone print coverage.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Industries We Serve (4-col grid of 6 cards) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center">
            Industries We Serve
          </h2>
          <p className="mt-3 text-base text-neutral-400 text-center max-w-2xl mx-auto">
            Proven across global retail and export supply chains.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BedDouble, title: "Home Textiles", desc: "Bedding, towels & curtains" },
              { icon: Shirt, title: "Fashion & Apparel", desc: "Shirts, knitwear & denim" },
              { icon: Sparkles, title: "Luxury & Gifting", desc: "Fragrances, watches & sets" },
              { icon: ShoppingBag, title: "Retail Chains", desc: "High-street & supermarket" },
              { icon: Package, title: "E-Commerce", desc: "D2C subscription mailers" },
              { icon: Box, title: "Consumer Goods", desc: "FMCG & personal care" },
            ].map((ind) => (
              <div
                key={ind.title}
                className="rounded-2xl border border-white/10 bg-[#1A1A18] p-6 space-y-3"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
                  <ind.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  {ind.title}
                </h3>
                <p className="text-xs text-neutral-400">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Custom Sizes Available */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1A1A18]">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Custom Sizes Available
          </h2>
          <p className="mt-3 text-base text-neutral-400">
            Every dieline is engineered to the exact millimeter of your product.
          </p>
          <h3 className="mt-8 text-sm font-semibold uppercase tracking-widest text-neutral-400">
            Common reference sizes
          </h3>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {REFERENCE_SIZES.map((sz) => (
              <div
                key={sz.label}
                className="p-4 bg-white/10 rounded-lg text-left"
              >
                <div className="text-xs text-neutral-300">{sz.label}</div>
                <div className="mt-1 text-sm font-bold text-white">
                  {sz.dims}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
            >
              Request Custom Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Product Gallery (9 aspect-[4/3] cards) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-[#1A1A18] px-4 py-1 text-xs font-semibold text-neutral-300">
              Gallery
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
              Product Gallery
            </h2>
            <p className="mt-3 text-base text-neutral-400">
              Recent {product.title} finishes and structural samples.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImgs.map((src, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#1A1A18] flex items-end"
              >
                <Image
                  src={src}
                  alt={`${product.title} sample ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 389px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131312]/80 via-transparent to-transparent" />
                <span className="relative z-10 p-4 text-xs font-semibold text-white">
                  {product.title} — Sample 0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 & 8: Customization Options + FAQ */}
      <ProductDetailClient product={product} />

      <BottomCta />
    </div>
  );
}
