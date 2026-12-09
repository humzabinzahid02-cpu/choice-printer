import Link from "next/link";
import { BRAND, PRODUCT_CATEGORIES } from "@/lib/site-data";
import { ChoiceLogo } from "./ChoiceLogo";

export function Footer() {
  return (
    <footer className="bg-[#131312] text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center text-white"
              aria-label="Choice Printers Home"
            >
              <ChoiceLogo size="md" />
            </Link>

            <p className="text-sm font-medium text-neutral-200">
              {BRAND.legalName}
            </p>
            <p className="text-xs italic text-neutral-400">
              &ldquo;{BRAND.slogan}&rdquo;
            </p>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              {BRAND.address}
            </p>

            <div className="space-y-1 text-sm text-neutral-400">
              <p>
                Email:{" "}
                <a
                  href={`mailto:${BRAND.emailGeneral}`}
                  className="text-white hover:underline"
                >
                  {BRAND.emailGeneral}
                </a>{" "}
                · Web:{" "}
                <a
                  href={`https://${BRAND.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white hover:underline"
                >
                  {BRAND.website}
                </a>
              </p>
              <p>
                Ph: <span className="text-white">{BRAND.phonePrimary}</span> · Mob:{" "}
                <span className="text-white">{BRAND.phoneSecondary}</span>
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {["Facebook", "Instagram", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#top"
                  aria-label={social}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-neutral-300 hover:bg-white hover:text-black transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-white">Products</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/products/${cat.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {cat.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/facility" className="hover:text-white transition-colors">
                    Our Facility
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="hover:text-white transition-colors">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link href="/sustainability" className="hover:text-white transition-colors">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Resources</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                <li>
                  <Link href="/options" className="hover:text-white transition-colors">
                    Options Library
                  </Link>
                </li>
                <li>
                  <Link href="/industries" className="hover:text-white transition-colors">
                    Industries
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Blog & Insights
                  </Link>
                </li>
                <li>
                  <Link href="/quote" className="hover:text-white transition-colors">
                    Get Instant Quote
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-500">
            <span>© 2026 {BRAND.name}. All rights reserved.</span>
            <Link href="/privacy-policy" className="hover:text-neutral-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-neutral-300">
              Terms
            </Link>
            <Link href="/cookie-policy" className="hover:text-neutral-300">
              Cookie Policy
            </Link>
            <Link href="/legal-and-certifications" className="hover:text-neutral-300">
              Certifications
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["FSC® Certified", "OEKO-TEX® 100", "FBR Registered", "Textile & Pharma"].map(
              (badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/15 bg-[#161615] px-3 py-1 text-[11px] font-medium text-neutral-300"
                >
                  {badge}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
