"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/site-data";
import { ChoiceLogo } from "./ChoiceLogo";

const COMPANY_LINKS = [
  {
    label: "About Us",
    href: "/about",
    desc: "Three decades of commercial printing & packaging craft.",
  },
  {
    label: "Our Facility",
    href: "/facility",
    desc: "22,500 sq ft offset, die-cutting & rigid box plant.",
  },
  {
    label: "Our Process",
    href: "/process",
    desc: "5-step workflow from inquiry to global delivery.",
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    desc: "FSC boards, soy inks & plastic-free goals.",
  },
  {
    label: "Blog & Insights",
    href: "/blog",
    desc: "Packaging engineering & brand guides.",
  },
];

const COMPANY_EXPLORE = [
  {
    label: "Request a quote",
    href: "/quote",
    desc: "Pricing aligned to your brief & volume.",
  },
  {
    label: "Contact our team",
    href: "/contact",
    desc: "Speak directly with our packaging specialists.",
  },
  {
    label: "Options library",
    href: "/options",
    desc: "Materials, finishes & specifications.",
  },
];

const PRODUCT_MENU_ITEMS = [
  {
    label: "Textile & Home Packaging",
    href: "/products/textile-home-packaging",
    desc: "Insert cards, wraps & retail-ready packaging for home fabrics.",
  },
  {
    label: "Garment Packaging",
    href: "/products/garment-packaging",
    desc: "Labels, tags & branding elements for fashion brands.",
  },
  {
    label: "Luxury Packaging",
    href: "/products/luxury-packaging",
    desc: "Premium materials & finishes for cosmetics & perfumes.",
  },
  {
    label: "Custom Packaging",
    href: "/products/custom-packaging",
    desc: "Tailored solutions for retail, eCommerce & specialty needs.",
  },
  {
    label: "Business Print Materials",
    href: "/products/business-print-materials",
    desc: "Marketing materials & corporate stationery for branding.",
  },
  {
    label: "Eco-Friendly Packaging",
    href: "/products/eco-friendly-packaging",
    desc: "FSC, recycled & low-impact sustainable options.",
  },
  {
    label: "Retail & Display Packaging",
    href: "/products/retail-display-packaging",
    desc: "PDQ, shelf-ready & retail display solutions.",
  },
  {
    label: "Labels & Stickers",
    href: "/products/labels-stickers",
    desc: "Barcode labels, price stickers & custom adhesive solutions.",
  },
];

const PRODUCT_EXPLORE = [
  {
    label: "View all products",
    href: "/products",
    desc: "Browse the full catalog in one place.",
  },
  {
    label: "Options library",
    href: "/options",
    desc: "Materials, finishes & specifications.",
  },
  {
    label: "Get an instant quote",
    href: "/quote",
    desc: "Pricing aligned to your brief & volume.",
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"company" | "products" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const leftItems = openMenu === "company" ? COMPANY_LINKS : PRODUCT_MENU_ITEMS;
  const rightItems = openMenu === "company" ? COMPANY_EXPLORE : PRODUCT_EXPLORE;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? "bg-[#131312]/85 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10"
          : "bg-[#131312] border-b border-transparent"
      }`}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Choice Printers Logo */}
        <Link
          href="/"
          className="flex items-center text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg"
          onClick={() => setMobileOpen(false)}
          aria-label="Choice Printers Home"
        >
          <ChoiceLogo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-300">
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("company")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "company" ? null : "company")
              }
              className="flex items-center gap-1 py-2 hover:text-white transition-colors cursor-pointer"
            >
              Company
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openMenu === "company" ? "rotate-180 text-white" : ""
                }`}
              />
            </button>
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("products")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "products" ? null : "products")
              }
              className="flex items-center gap-1 py-2 hover:text-white transition-colors cursor-pointer"
            >
              Products
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openMenu === "products" ? "rotate-180 text-white" : ""
                }`}
              />
            </button>
          </div>

          <Link
            href="/services"
            className="py-2 hover:text-white transition-colors"
            onMouseEnter={() => setOpenMenu(null)}
          >
            Services
          </Link>
          <Link
            href="/industries"
            className="py-2 hover:text-white transition-colors"
            onMouseEnter={() => setOpenMenu(null)}
          >
            Industries
          </Link>
          <Link
            href="/options"
            className="py-2 hover:text-white transition-colors"
            onMouseEnter={() => setOpenMenu(null)}
          >
            Options Library
          </Link>
          <Link
            href="/contact"
            className="py-2 hover:text-white transition-colors"
            onMouseEnter={() => setOpenMenu(null)}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/quote"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-neutral-200"
          >
            Get Quote
          </Link>
          <button
            type="button"
            aria-label="Toggle Menu"
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-white hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Floating Rounded Two-Panel Mega Menu (Matches colourclubprinters.com) */}
      {openMenu && (
        <div className="hidden lg:block pointer-events-none fixed inset-x-0 top-[68px] z-50 px-4">
          <div className="pointer-events-auto mx-auto max-w-[780px] rounded-2xl border border-white/12 bg-[#1A1A18] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-12">
            {/* Left Category Panel */}
            <div className="col-span-7 p-7 bg-[#1A1A18]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400 mb-4">
                {openMenu === "products" ? "BROWSE BY CATEGORY" : "COMPANY"}
              </p>
              <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                {leftItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="group block rounded-xl p-2 -m-2 hover:bg-white/[0.05] transition-colors"
                  >
                    <div className="text-[13px] font-semibold text-white group-hover:text-[#53A4CF] transition-colors">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-neutral-400">
                      {item.desc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Explore Panel */}
            <div className="col-span-5 p-7 bg-[#222220] border-l border-white/10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400 mb-4">
                {openMenu === "products" ? "EXPLORE" : "GET STARTED"}
              </p>
              <div className="space-y-4">
                {rightItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="group block rounded-xl p-2 -m-2 hover:bg-white/[0.05] transition-colors"
                  >
                    <div className="text-[13px] font-semibold text-white group-hover:text-[#53A4CF] transition-colors">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-neutral-400">
                      {item.desc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#131312] px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Company
            </p>
            {COMPANY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2 text-sm text-neutral-200 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="space-y-1">
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Products
            </p>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-2 py-2 text-sm font-medium text-white hover:bg-white/5"
            >
              All Products
            </Link>
            {PRODUCT_MENU_ITEMS.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-1.5 text-sm text-neutral-300 hover:bg-white/5"
              >
                {cat.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-white/10 pt-3 space-y-1">
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-2 py-2 text-sm text-neutral-200 hover:bg-white/5"
            >
              Services
            </Link>
            <Link
              href="/industries"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-2 py-2 text-sm text-neutral-200 hover:bg-white/5"
            >
              Industries
            </Link>
            <Link
              href="/options"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-2 py-2 text-sm text-neutral-200 hover:bg-white/5"
            >
              Options Library
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-2 py-2 text-sm text-neutral-200 hover:bg-white/5"
            >
              Contact
            </Link>
          </div>
          <Link
            href="/quote"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black"
          >
            {BRAND.name} — Get Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
