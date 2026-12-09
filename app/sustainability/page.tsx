import {
  Award,
  CheckCircle2,
  Droplets,
  Factory,
  Globe,
  Leaf,
  Recycle,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import { BottomCta } from "@/components/BottomCta";
import { BRAND } from "@/lib/site-data";

const LEAVES = [
  { left: "8%", size: 22, fallDur: "11s", swayDur: "3.8s", delay: "0s", swayW: "22px", baseRot: "15deg", rotI: "25deg" },
  { left: "26%", size: 18, fallDur: "14s", swayDur: "4.4s", delay: "2s", swayW: "28px", baseRot: "-20deg", rotI: "30deg" },
  { left: "50%", size: 26, fallDur: "12.5s", swayDur: "3.5s", delay: "1s", swayW: "18px", baseRot: "10deg", rotI: "20deg" },
  { left: "74%", size: 20, fallDur: "13.5s", swayDur: "4.2s", delay: "3.5s", swayW: "26px", baseRot: "-12deg", rotI: "28deg" },
  { left: "90%", size: 24, fallDur: "10.5s", swayDur: "3.6s", delay: "1.5s", swayW: "20px", baseRot: "25deg", rotI: "22deg" },
];

export default function SustainabilityPage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#131312]">
      {/* Hero */}
      <section className="relative min-h-[min(640px,calc(100vh-72px))] flex items-center justify-center bg-[#131312] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {LEAVES.map((leaf, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="falling-leaf text-[#0F5A45]"
            style={
              {
                left: leaf.left,
                "--fall-dur": leaf.fallDur,
                "--sway-dur": leaf.swayDur,
                "--fall-delay": leaf.delay,
                "--sway-w": leaf.swayW,
                "--base-rot": leaf.baseRot,
                "--rot-i": leaf.rotI,
              } as React.CSSProperties
            }
          >
            <Leaf style={{ width: leaf.size, height: leaf.size }} />
          </div>
        ))}

        <div className="relative z-10 mx-auto max-w-4xl text-center animate-text-reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0F5A45]/60 bg-[#0F5A45]/20 px-4 py-1.5 text-xs font-semibold text-emerald-300">
            Environmental Responsibility
          </span>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            Sustainable Packaging for a Better Future
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400">
            {BRAND.name} pairs FSC-certified fiber, soy-based inks, and
            plastic-free structural engineering to meet global ESG goals.
          </p>
        </div>
      </section>

      {/* Section 2: Commitment Split */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div data-sr-wait="">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              We don&apos;t just Manufacture Packaging. We design it
              Responsibly.
            </h2>
            <p className="mt-6 text-base text-neutral-400 leading-relaxed">
              Every structural dieline is optimized to minimize board offcuts,
              eliminate unnecessary plastic trays, and ensure end-of-life
              recyclability across UK, EU, and US recovery streams.
            </p>
          </div>

          <div data-sr-wait="" style={{ "--sr-d": "120ms" } as React.CSSProperties} className="space-y-6">
            {[
              {
                title: "Sustainable Materials",
                desc: "FSC virgin boards, 100% recycled CCNB, and unbleached kraft stocks.",
              },
              {
                title: "Waste Reduction",
                desc: "Automated sheet nesting and 100% baled trim recovery back to paper mills.",
              },
              {
                title: "Verified Sourcing",
                desc: "FSC® Chain-of-Custody (SGSHK-COC-430102) & OEKO-TEX® Standard 100 certified production.",
              },
              {
                title: "Energy Efficiency",
                desc: "Modernized low-energy press scheduling and LED-UV curing lines.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#1A1A18] p-6"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-neutral-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Certifications & Compliance */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-white">
              Certifications &amp; Compliance
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Verified international standards backing every shipment.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Trees,
                title: "FSC Certified",
                desc: "Chain-of-custody certified paperboard sourced from responsibly managed forests.",
                bullets: ["Traceable fiber origin", "Supports forest conservation", "Retailer-approved labeling"],
              },
              {
                icon: Award,
                title: "ISO 9001",
                desc: "Certified quality management ensuring consistent GSM, color, and tolerances.",
                bullets: ["Documented QC checkpoints", "Spectrophotometer ink control", "Continuous process audits"],
              },
              {
                icon: ShieldCheck,
                title: "Sedex Member",
                desc: "Committed to ethical trade, safe working conditions, and supply chain integrity.",
                bullets: ["Ethical labor compliance", "Health & safety audited", "UK/EU retail ready"],
              },
            ].map((cert) => (
              <div
                key={cert.title}
                data-sr-wait=""
                className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-5"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                  <cert.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-white">{cert.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {cert.desc}
                </p>
                <ul className="space-y-2 pt-2">
                  {cert.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs text-neutral-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Sustainable Materials We Use */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-white">
              Sustainable Materials We Use
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              High-performance substrates engineered for circularity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {[
              {
                icon: Recycle,
                title: "Recycled Paperboard",
                desc: "100% post-consumer recycled CCNB and greyboard cores with zero compromise on structural crush strength.",
              },
              {
                icon: Trees,
                title: "FSC-Certified Sources",
                desc: "Virgin SBS and folding boxboards verified under strict FSC chain-of-custody standards.",
              },
              {
                icon: Leaf,
                title: "Kraft Materials",
                desc: "Unbleached natural brown and white kraft stocks free from harsh optical brighteners.",
              },
              {
                icon: Droplets,
                title: "Low-Impact Inks",
                desc: "Soy and vegetable-based offset inks paired with repulpable water-based aqueous coatings.",
              },
            ].map((mat) => (
              <div key={mat.title} className="flex items-start gap-6">
                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-black">
                  <mat.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{mat.title}</h3>
                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                    {mat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Smarter Manufacturing, Lower Impact */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-4xl font-bold text-white">
              Smarter Manufacturing, Lower Impact
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Efficiency built into every stage of production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: LayersIcon, title: "Efficient Material Usage", desc: "CAD gang-nesting reduces trim waste per sheet." },
              { icon: Recycle, title: "Waste Reduction Systems", desc: "100% of offcuts baled and recycled into new pulp." },
              { icon: ShieldCheck, title: "Quality Control", desc: "Inline inspection minimizes reprints and defects." },
              { icon: Factory, title: "Optimized Cycles", desc: "Consolidated runs cut energy consumption per unit." },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 text-center space-y-4"
              >
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                <p className="text-sm text-neutral-400">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Sustainability Goals & Roadmap */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-white">
              Sustainability Goals &amp; Roadmap
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Measurable milestones guiding Choice Printer&apos;s transition to
              circular packaging.
            </p>
          </div>

          {[
            {
              phase: "Foundation & Transparency",
              items: ["FSC® Chain-of-Custody (SGSHK-COC-430102)", "OEKO-TEX® Standard 100 (21.HPK.61962)", "Zero-waste trim recovery", "Full ink & adhesive SDS disclosure"],
            },
            {
              phase: "Innovation & Expansion",
              items: ["Plastic-free aqueous barrier coatings", "Fluted paperboard inserts replacing EVA/PVC", "Soy-based ink standard across offset lines", "PLA compostable window films"],
            },
            {
              phase: "Leadership & Impact",
              items: ["90%+ recycled & FSC board share", "Closed-loop mill partnerships", "Client carbon-footprint packaging audits", "Regional consolidation hubs"],
            },
            {
              phase: "Carbon Neutral Vision",
              items: ["Solar-assisted press operations", "Net-zero Scope 1 & 2 plant emissions", "100% plastic-free standard catalog", "Verified annual ESG reporting"],
            },
          ].map((block) => (
            <div
              key={block.phase}
              className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 sm:p-10"
            >
              <h3 className="text-2xl font-bold text-white mb-6">{block.phase}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {block.items.map((it) => (
                  <div key={it} className="flex items-center gap-3 text-sm text-neutral-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Why Sustainability Matters */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-white">
              Why Sustainability Matters
            </h2>
            <p className="mt-4 text-base text-neutral-400">
              Responsible packaging protects both your brand reputation and
              retail compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { icon: Globe, title: "Global Compliance", desc: "Meet UK Plastic Packaging Tax and EU PPWR regulations effortlessly." },
              { icon: Sparkles, title: "Improved Brand Image", desc: "Tactile natural kraft and plastic-free designs signal modern quality." },
              { icon: Leaf, title: "Eco-Conscious Customers", desc: "Shoppers actively reward brands with recyclable, plastic-free unboxing." },
              { icon: Award, title: "Retail Standards", desc: "Pass strict supermarket and high-street ESG supplier scorecards." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-6">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-black">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BottomCta />
    </div>
  );
}

function LayersIcon(props: { className?: string }) {
  return <Factory {...props} />;
}
