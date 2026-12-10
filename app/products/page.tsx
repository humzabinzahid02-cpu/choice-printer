import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { HalftoneCanvas } from "@/components/HalftoneCanvas";
import { ProductVisual } from "@/components/ProductVisual";
import { BRAND, PRODUCT_CATEGORIES, TRUSTED_BRANDS } from "@/lib/site-data";

export default function ProductsPage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Hero */}
      <section className="relative min-h-[min(640px,calc(100vh-72px))] flex items-center justify-center bg-[#131312] overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="absolute inset-0">
          <HalftoneCanvas />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-[#1A1A18] px-4 py-1.5 text-xs font-semibold text-neutral-200">
            Complete Product Catalog
          </span>
          <h1 className="gradient-text-animate gradient-text-animate-auto mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            Explore Our Packaging Solutions
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400">
            Browse all 8 structural packaging and commercial print categories
            engineered in-house by {BRAND.name}.
          </p>
        </div>
      </section>

      {/* Brand Marquee */}
      <section className="h-[130px] flex items-center bg-[#131312] overflow-hidden">
        <div className="mx-auto max-w-7xl w-full brand-marquee-edge-fade overflow-hidden">
          <div className="brand-marquee-track flex w-max items-center gap-14 hover:[animation-play-state:paused]">
            {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((brand, idx) => (
              <span
                key={`${brand}-${idx}`}
                className="text-lg font-semibold text-neutral-400 whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Product Range Grid (3 columns, 8 categories) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight">
              Our Product Range
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Export-ready packaging crafted to your exact dimensions, GSM, and
              finish specifications.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCT_CATEGORIES.map((product, idx) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                data-sr-wait=""
                style={{ "--sr-d": `${(idx % 3) * 90}ms` } as React.CSSProperties}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A18] transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#131312]">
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
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#53A4CF]">
                    Explore <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}
