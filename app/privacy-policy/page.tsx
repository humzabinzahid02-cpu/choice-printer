import { BRAND } from "@/lib/site-data";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 space-y-6">
      <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
      <p className="text-sm text-neutral-400 leading-relaxed">
        {BRAND.name} respects your privacy. Any project specifications,
        dielines, or contact details submitted through our quote or inquiry
        forms are used strictly to prepare quotations and fulfill packaging
        orders.
      </p>
      <p className="text-sm text-neutral-400 leading-relaxed">
        For data inquiries, contact{" "}
        <span className="text-white">{BRAND.emailGeneral}</span>.
      </p>
    </div>
  );
}
