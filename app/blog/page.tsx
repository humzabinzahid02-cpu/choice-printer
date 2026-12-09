"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { BRAND } from "@/lib/site-data";

const POSTS = [
  {
    title: "Choosing Between SBS Ivory and Duplex Board for Textile Export",
    category: "Brand Strategy",
    author: "Choice Printer Editorial",
    date: "November 2026",
    img: "/images/textile-home.jpg",
    excerpt:
      "How GSM stiffness, whiteness, and anti-scuff matte lamination affect shelf perception in UK and EU retail chains.",
  },
  {
    title: "Transitioning from Plastic Polybags to FSC Paper Belly Bands",
    category: "Sustainability",
    author: "Choice Printer ESG Desk",
    date: "October 2026",
    img: "/images/garment.jpg",
    excerpt:
      "A practical structural guide for bedding and apparel brands eliminating single-use plastics from retail packs.",
  },
  {
    title: "Hot Foil Stamping vs. Raised Spot UV on Matte Black Rigid Boxes",
    category: "Brand Strategy",
    author: "Choice Printer Prepress",
    date: "September 2026",
    img: "/images/luxury.jpg",
    excerpt:
      "Comparing tactile depth, metallic reflectivity, and unit-cost scaling for luxury unboxing experiences.",
  },
  {
    title: "Why Soy-Based Offset Inks Improve Paperboard Recyclability",
    category: "Sustainability",
    author: "Choice Printer ESG Desk",
    date: "August 2026",
    img: "/images/labels.jpg",
    excerpt:
      "Understanding de-inking efficiency, low-VOC press rooms, and Pantone vibrancy on recycled kraft.",
  },
];

const FILTERS = ["All", "Brand Strategy", "Sustainability"];

export default function BlogPage() {
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? POSTS : POSTS.filter((p) => p.category === filter);

  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Top Header */}
          <div className="mb-14">
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Blog
            </h1>
            <p className="mt-3 text-base text-neutral-400 max-w-2xl">
              Packaging engineering insights, sustainability guides, and print
              production notes from {BRAND.name}.
            </p>
          </div>

          {/* 2-Column Sidebar + Content Layout */}
          <div className="flex flex-col md:flex-row gap-12">
            {/* Left Sidebar */}
            <aside className="w-full md:w-56 shrink-0">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4">
                CATEGORIES
              </p>
              <div className="flex flex-row md:flex-col gap-2 flex-wrap">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                      filter === f
                        ? "bg-white text-black"
                        : "bg-[#1A1A18] text-neutral-300 border border-white/10 hover:bg-[#222220]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </aside>

            {/* Right 2-Column Article Grid */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-10">
              {visible.map((post) => (
                <article
                  key={post.title}
                  className="group rounded-2xl overflow-hidden border border-white/10 bg-[#1A1A18] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden bg-[#131312]">
                      <Image
                        src={post.img}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 458px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#53A4CF]">
                        {post.category}
                      </span>
                      <h2 className="mt-2 text-xl font-bold text-white leading-snug">
                        {post.title}
                      </h2>
                      <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 flex items-center justify-between text-xs text-neutral-500">
                    <span>
                      {post.author} · {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-[#53A4CF]">
                      Read article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}
