"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Upload } from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { BRAND, PRODUCT_CATEGORIES } from "@/lib/site-data";

const FINISH_OPTIONS = [
  "Matte Coating",
  "Gloss Coating",
  "Soft Touch",
  "Foil Stamping",
  "Emboss/Deboss",
  "Spot UV",
];

const FAQS = [
  {
    q: "How fast will I receive my custom quote?",
    a: "Our estimating team issues itemized quotations within 24 hours on business days.",
  },
  {
    q: "Are physical CAD samples available before mass production?",
    a: "Yes. We can produce unprinted white structural dummies and printed wet-proofs for your approval.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "Standard custom folding cartons start at 1,000 units per SKU; labels and rigid boxes vary by spec.",
  },
  {
    q: "Can I upload my artwork or dieline later?",
    a: "Yes! Attach a reference file now or simply share approximate dimensions and our CAD team will assist.",
  },
];

export default function QuotePage() {
  const [selectedFinishes, setSelectedFinishes] = useState<string[]>([
    "Matte Coating",
  ]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFinish = (chip: string) => {
    setSelectedFinishes((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Hero (py-20) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="gradient-text-animate gradient-text-animate-auto text-5xl sm:text-6xl font-bold tracking-tight">
          Get Instant Quote
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
          Share your packaging dimensions, material preferences, and quantity to
          receive a tailored estimate from {BRAND.name}.
        </p>
      </section>

      {/* Section 2: Quote Request Form + 3-Col Trust Strip */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 sm:p-12">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h2 className="text-2xl font-bold text-white">
                  Quote Request Submitted
                </h2>
                <p className="text-sm text-neutral-400 max-w-md mx-auto">
                  Our estimating team at {BRAND.name} has received your specs
                  and will send your itemized quotation within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black cursor-pointer"
                >
                  Submit Another Quote
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-10"
              >
                {/* Group 1: Contact Information */}
                <div>
                  <h2 className="text-xl font-bold text-white mb-6 pb-3 border-b border-white/10">
                    Contact Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="q-name" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="q-name"
                        name="fullName"
                        required
                        type="text"
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-email" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Email
                      </label>
                      <input
                        id="q-email"
                        name="email"
                        required
                        type="email"
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-company" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Company
                      </label>
                      <input
                        id="q-company"
                        name="company"
                        type="text"
                        placeholder="Brand or company name"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-phone" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Phone
                      </label>
                      <input
                        id="q-phone"
                        name="phone"
                        type="tel"
                        placeholder="+44 / +1 / +92..."
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Group 2: Product Details */}
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-white pb-3 border-b border-white/10">
                    Product Details
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="q-product" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Product Type
                      </label>
                      <select
                        id="q-product"
                        name="productType"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                      >
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="q-material" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Material
                      </label>
                      <select
                        id="q-material"
                        name="material"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                      >
                        <option>SBS C1S / Ivory Board (300–400gsm)</option>
                        <option>Duplex Greyback / CCNB (350–450gsm)</option>
                        <option>Natural / Black Kraft (300–450gsm)</option>
                        <option>E-Flute / B-Flute Corrugated</option>
                        <option>1200–1500gsm Rigid Kappa Board</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="q-dims" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Size / Dimensions (L × W × H)
                      </label>
                      <input
                        id="q-dims"
                        name="dimensions"
                        type="text"
                        placeholder="e.g. 220 x 160 x 80 mm"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-qty" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Quantity
                      </label>
                      <input
                        id="q-qty"
                        name="quantity"
                        type="text"
                        placeholder="e.g. 5,000 units"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* 6-Button Finish Selector */}
                  <div>
                    <span className="block text-xs font-medium text-neutral-400 mb-2.5">
                      Finishes &amp; Coatings
                    </span>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {FINISH_OPTIONS.map((chip) => {
                        const active = selectedFinishes.includes(chip);
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => toggleFinish(chip)}
                            className={`rounded-xl px-4 py-3 text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? "bg-white text-black"
                                : "border border-white/15 bg-[#131312] text-neutral-300 hover:bg-white/10"
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="q-notes" className="block text-xs font-medium text-neutral-400 mb-1.5">
                      Project Notes
                    </label>
                    <textarea
                      id="q-notes"
                      name="notes"
                      rows={4}
                      placeholder="Target delivery port, insert details, Pantone codes..."
                      className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                    />
                  </div>

                  {/* File Upload Zone */}
                  <div>
                    <label
                      htmlFor="q-file"
                      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-[#131312] px-6 py-8 text-center hover:border-white/40 transition-colors cursor-pointer"
                    >
                      <Upload className="h-7 w-7 text-neutral-400 mb-2" />
                      <span className="text-sm font-semibold text-white">
                        {fileName
                          ? `Selected: ${fileName}`
                          : "Upload Dieline or Artwork (PDF, AI, ZIP)"}
                      </span>
                      <span className="mt-1 text-xs text-neutral-500">
                        Optional — drag &amp; drop or click to browse
                      </span>
                      <input
                        id="q-file"
                        name="artwork"
                        type="file"
                        className="sr-only"
                        onChange={(e) =>
                          setFileName(e.target.files?.[0]?.name ?? null)
                        }
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-white py-4 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Submit Quote Request
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* 3-Column Trust Strip */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Fast Response", desc: "Itemized quotes within 24 hours" },
              { title: "Free Samples", desc: "CAD white dummies on confirmed orders" },
              { title: "Expert Guidance", desc: "Dedicated structural & prepress team" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#1A1A18] p-6 text-center"
              >
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-neutral-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: FAQ */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Helpful details before submitting your quotation request.
            </p>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-white/10 bg-[#1A1A18] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left text-base font-semibold text-white cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-neutral-400 transition-transform ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-neutral-400 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}
