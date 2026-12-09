import { BRAND, CERTIFICATIONS, FBR_REGISTRATION } from "@/lib/site-data";

export default function LegalAndCertificationsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-white">
          Legal &amp; Certifications
        </h1>
        <p className="text-base text-neutral-400 leading-relaxed">
          {BRAND.legalName} operates under verified FSC® Chain-of-Custody,
          OEKO-TEX® Standard 100, and Federal Board of Revenue (FBR)
          registration standards in Faisalabad, Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.code}
            className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-3"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#53A4CF]">
              {cert.standards}
            </p>
            <h2 className="text-2xl font-bold text-white">{cert.name}</h2>
            <p className="text-sm font-medium text-neutral-200">
              Certificate No: {cert.code}
            </p>
            <p className="text-xs text-neutral-400">{cert.validity}</p>
            <p className="text-sm text-neutral-300 leading-relaxed pt-2">
              {cert.scope}
            </p>
            <p className="text-xs text-neutral-500 pt-1">Site: {cert.site}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-8 space-y-4">
        <h2 className="text-2xl font-bold text-white">
          FBR Tax Registration Particulars
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-neutral-400">Business Name</p>
            <p className="font-semibold text-white">{FBR_REGISTRATION.businessName}</p>
          </div>
          <div>
            <p className="text-neutral-400">Taxpayer / Proprietor</p>
            <p className="font-semibold text-white">{FBR_REGISTRATION.taxpayerName}</p>
          </div>
          <div>
            <p className="text-neutral-400">Registration / Reference No.</p>
            <p className="font-semibold text-white">
              {FBR_REGISTRATION.registrationNo} ({FBR_REGISTRATION.referenceNo})
            </p>
          </div>
          <div>
            <p className="text-neutral-400">Registered On / Sales Tax w.e.f.</p>
            <p className="font-semibold text-white">
              {FBR_REGISTRATION.registeredOn} · Sales Tax {FBR_REGISTRATION.salesTaxEffective}
            </p>
          </div>
          <div>
            <p className="text-neutral-400">Tax Office</p>
            <p className="font-semibold text-white">{FBR_REGISTRATION.taxOffice}</p>
          </div>
          <div>
            <p className="text-neutral-400">Principal Activity</p>
            <p className="font-semibold text-white">{FBR_REGISTRATION.principalActivity}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-neutral-400">Registered Address</p>
            <p className="font-semibold text-white">{FBR_REGISTRATION.registeredAddress}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
