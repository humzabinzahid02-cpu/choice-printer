import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BottomCta() {
  return (
    <section className="relative py-24 bg-[#131312] text-white overflow-hidden px-4 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(72.35% 197.74% at 70% 50%, rgba(255,255,255,0.07) 0%, transparent 50%), radial-gradient(72.35% 197.74% at 30% 50%, rgba(255,255,255,0.07) 0%, transparent 50%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-[1.1] tracking-tight">
          Ready to Create Premium Packaging?
        </h2>
        <p className="text-lg sm:text-xl text-neutral-400 mb-12 max-w-2xl mx-auto">
          Get an instant quote and see how we can elevate your brand with custom
          packaging solutions
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 rounded-xl h-12 sm:h-14 px-8 text-sm font-semibold shadow-lg transition-colors"
          >
            Get Instant Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 rounded-xl h-12 sm:h-14 px-8 text-sm font-semibold transition-colors"
          >
            Schedule Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
