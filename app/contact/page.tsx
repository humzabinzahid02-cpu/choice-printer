"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { BRAND } from "@/lib/site-data";

const FAQS = [
  {
    q: "What is your typical production turnaround time?",
    a: "Standard folding cartons and textile sleeves ship in 10–14 business days after artwork & sample approval; luxury rigid boxes take 15–20 business days.",
  },
  {
    q: "Do you export outside Pakistan?",
    a: "Yes. Choice Printer exports directly to the UK, European Union, and North America via air and sea freight.",
  },
  {
    q: "Can you help create our dieline from scratch?",
    a: "Yes—our structural CAD engineers build custom dielines and physical white samples based on your product dimensions.",
  },
  {
    q: "What file formats do you accept for artwork?",
    a: "We prefer print-ready vector PDF/X-4, Adobe Illustrator (.ai), or packaged InDesign files with fonts outlined and 3mm bleed.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Hero (py-20) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="gradient-text-animate gradient-text-animate-auto text-4xl sm:text-6xl font-bold tracking-tight">
          Get in Touch
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-400">
          Speak directly with {BRAND.name}&apos;s packaging engineers, prepress
          team, and export desk.
        </p>
      </section>

      {/* Section 2: Contact Info & Form (pb-24) */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          {/* Top 3-Column Contact Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white">Email Us</h2>
              <p className="text-sm text-neutral-400">{BRAND.emailGeneral}</p>
              <p className="text-sm text-neutral-400">{BRAND.emailQuotes}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white">Call Us</h2>
              <p className="text-sm text-neutral-400">{BRAND.phonePrimary}</p>
              <p className="text-sm text-neutral-400">{BRAND.phoneSecondary}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white">Visit Us</h2>
              <p className="text-sm text-neutral-400">{BRAND.address}</p>
            </div>
          </div>

          {/* 4th Full-Width Business Information Card */}
          <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8">
            <h2 className="text-xl font-bold text-white mb-5">
              Business information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-neutral-400">Company Name</span>
                <span className="font-semibold text-white">{BRAND.name}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-neutral-400">Division</span>
                <span className="font-semibold text-white">
                  Paper Printing &amp; Packaging Services
                </span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-neutral-400">Established</span>
                <span className="font-semibold text-white">2001</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-neutral-400">Export Markets</span>
                <span className="font-semibold text-white">
                  UK · EU · USA · Global
                </span>
              </div>
            </div>
          </div>

          {/* Bottom 2-Column Split: Form Left, Stacked Info Cards Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-4">
            <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                  <h2 className="text-2xl font-semibold text-white">
                    Message Sent
                  </h2>
                  <p className="text-sm text-neutral-400">
                    Thank you for reaching out to {BRAND.name}. We&apos;ll reply
                    within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <h2 className="text-2xl font-bold text-white">
                    Send Us a Message
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Name
                      </label>
                      <input
                        id="c-name"
                        name="name"
                        required
                        type="text"
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Email
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        required
                        type="email"
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Phone
                      </label>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        placeholder="+44 / +1 / +92..."
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Subject
                      </label>
                      <input
                        id="c-subject"
                        name="subject"
                        type="text"
                        placeholder="Packaging inquiry"
                        className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-medium text-neutral-400 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      required
                      rows={5}
                      placeholder="How can Choice Printer help?"
                      className="w-full rounded-xl border border-white/15 bg-[#131312] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-white py-3.5 text-sm font-bold tracking-wider uppercase text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Business Hours</h3>
                <p className="text-sm text-neutral-400">
                  Monday – Saturday: 9:00 AM – 6:00 PM (PKT / GMT+5)
                </p>
                <p className="text-sm text-neutral-500">Sunday: Closed</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  We&apos;re Here to Help
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Need material samples, Pantone swatch checks, or structural
                  advice? Our technical desk responds within 24 hours.
                </p>
              </div>

              <div className="rounded-3xl border border-white/15 bg-[#1F1F1D] p-8 space-y-4">
                <h3 className="text-xl font-bold text-white">
                  Need a Quote Instead?
                </h3>
                <p className="text-sm text-neutral-400">
                  Submit your dimensions, board GSM, and finishes for an
                  itemized estimate.
                </p>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
                >
                  Get Instant Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: FAQ (2-column split) */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="gradient-text-animate text-4xl sm:text-5xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Quick answers about lead times, sampling, and export shipping.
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
