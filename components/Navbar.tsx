"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
    desc: "CTP, offset, flexo & finishing plant in Faisalabad.",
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
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"company" | "products" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoLinkRef = useRef<HTMLAnchorElement | null>(null);
  const ctaLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const applyScrollStyles = () => {
      rafId = 0;
      const p = Math.min(Math.max(window.scrollY / 140, 0), 1);
      const logoScale = 1 - p * 0.45;
      const logoOpacity = 1 - p;
      const ctaOpacity = Math.max(1 - p * 1.35, 0);

      const logoEl = logoLinkRef.current;
      if (logoEl) {
        logoEl.style.transform = `scale(${mobileOpen ? 1 : logoScale})`;
        logoEl.style.opacity = String(mobileOpen ? 1 : logoOpacity);
        logoEl.style.pointerEvents =
          !mobileOpen && logoOpacity < 0.08 ? "none" : "auto";
      }

      const ctaEl = ctaLinkRef.current;
      if (ctaEl) {
        ctaEl.style.opacity = String(ctaOpacity);
        ctaEl.style.transform = `scale(${1 - (1 - ctaOpacity) * 0.15})`;
        ctaEl.style.pointerEvents = ctaOpacity < 0.08 ? "none" : "auto";
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(applyScrollStyles);
      }
    };

    applyScrollStyles();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mobileOpen]);

  const leftItems = openMenu === "company" ? COMPANY_LINKS : PRODUCT_MENU_ITEMS;
  const rightItems = openMenu === "company" ? COMPANY_EXPLORE : PRODUCT_EXPLORE;

  const isCompanyActive = ["/about", "/facility", "/process", "/sustainability", "/blog"].includes(pathname);
  const isProductsActive = pathname.startsWith("/products");

  return (
    <header
      className="fixed inset-x-0 top-0 z-[120] w-full lg:pointer-events-none"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3 pb-2 sm:pt-5 sm:pb-3">
        <div className="relative flex h-14 sm:h-16 items-center justify-between">
          {/* Left Zone: Monogram-Only Logo (progressively shrinks & fades as you scroll) */}
          <Link
            ref={logoLinkRef}
            href="/"
            className="flex items-center text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg origin-left will-change-[transform,opacity]"
            onClick={() => setMobileOpen(false)}
            aria-label="Choice Printers Home"
          >
            <span className="sm:hidden">
              <ChoiceLogo size="md" monogramOnly />
            </span>
            <span className="hidden sm:inline-flex">
              <ChoiceLogo size="lg" monogramOnly />
            </span>
          </Link>

          {/* Center Zone: Floating Glossy Liquid-Glass Pill */}
          <div className="hidden lg:flex absolute inset-0 items-center justify-center pointer-events-none">
            <nav
              aria-label="Primary Navigation"
              className="pointer-events-auto glass-surface flex items-center gap-1 rounded-full px-2.5 py-1.5 transition-all duration-300"
            >
              <Link
                href="/"
                onMouseEnter={() => setOpenMenu(null)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  pathname === "/"
                    ? "bg-white text-black shadow-sm"
                    : "text-neutral-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                Home
              </Link>

              <button
                type="button"
                onMouseEnter={() => setOpenMenu("company")}
                onClick={() =>
                  setOpenMenu(openMenu === "company" ? null : "company")
                }
                className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isCompanyActive || openMenu === "company"
                    ? "bg-white text-black shadow-sm"
                    : "text-neutral-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                Company
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "company" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <button
                type="button"
                onMouseEnter={() => setOpenMenu("products")}
                onClick={() =>
                  setOpenMenu(openMenu === "products" ? null : "products")
                }
                className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isProductsActive || openMenu === "products"
                    ? "bg-white text-black shadow-sm"
                    : "text-neutral-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                Products
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {[
                { label: "Services", href: "/services" },
                { label: "Industries", href: "/industries" },
                { label: "Options", href: "/options" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setOpenMenu(null)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                    pathname === link.href
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Zone: CTA (scrubs out smoothly on scroll) + Mobile Glass Menu Button */}
          <div className="flex items-center gap-3">
            <Link
              ref={ctaLinkRef}
              href="/quote"
              className="btn-cmyk-accent hidden lg:inline-flex items-center justify-center rounded-xl px-5 py-2 text-xs font-bold uppercase tracking-wider text-black will-change-[transform,opacity]"
            >
              Get Quote
            </Link>
            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              className="pointer-events-auto relative z-10 lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full glass-surface text-white transition-transform active:scale-95 cursor-pointer touch-manipulation"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Floating Rounded Two-Panel Mega Menu */}
      {openMenu && (
        <div className="hidden lg:block pointer-events-none fixed inset-x-0 top-[76px] z-50 px-4">
          <div className="pointer-events-auto mx-auto max-w-[780px] rounded-2xl border border-white/15 bg-[#1A1A18]/95 backdrop-blur-2xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden grid grid-cols-12">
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
        <div className="pointer-events-auto lg:hidden mx-3 sm:mx-4 mt-1 rounded-3xl border border-white/15 bg-[#161615]/95 backdrop-blur-2xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] px-5 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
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
