import { BRAND } from "@/lib/site-data";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 space-y-6">
      <h1 className="text-4xl font-bold text-white">Terms &amp; Conditions</h1>
      <p className="text-sm text-neutral-400 leading-relaxed">
        All custom print and packaging orders produced by {BRAND.name} are
        governed by approved digital/physical proofs, agreed unit quantities
        (±5% standard industry tolerance), and written Incoterms.
      </p>
    </div>
  );
}
