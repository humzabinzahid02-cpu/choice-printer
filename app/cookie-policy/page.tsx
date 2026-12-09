import { BRAND } from "@/lib/site-data";

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 space-y-6">
      <h1 className="text-4xl font-bold text-white">Cookie Policy</h1>
      <p className="text-sm text-neutral-400 leading-relaxed">
        {BRAND.name} uses essential functional storage only to ensure smooth
        navigation and form interactions. No invasive third-party advertising
        trackers are loaded.
      </p>
    </div>
  );
}
