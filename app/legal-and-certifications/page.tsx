import Image from "next/image";
import { BRAND, CERTIFICATIONS, FBR_REGISTRATION } from "@/lib/site-data";

export default function LegalAndCertificationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 space-y-16">
      <div className="space-y-4 max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-white/15 bg-[#1A1A18] px-4 py-1.5 text-xs font-semibold text-[#53A4CF]">
          Proof of Authority
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white">
          Certifications &amp; Legal Registration
        </h1>
        <p className="text-base text-neutral-400 leading-relaxed">
          {BRAND.legalName} operates under verified FSC® Chain-of-Custody,
          OEKO-TEX® Standard 100, and Federal Board of Revenue (FBR)
          registration standards in Faisalabad, Pakistan.
        </p>
      </div>

      {/* Cropped Certificates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.code}
            className="rounded-3xl border border-white/10 bg-[#1A1A18] p-6 sm:p-8 space-y-6"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-white p-3">
              <Image
                src={cert.image}
                alt={cert.name}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-contain"
              />
            </div>
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#53A4CF]">
                {cert.standards}
              </p>
              <h2 className="text-2xl font-bold text-white">{cert.name}</h2>
              <p className="text-sm font-medium text-neutral-200">
                Certificate No: {cert.code}
              </p>
              <p className="text-xs text-neutral-400">{cert.validity}</p>
              <p className="text-sm text-neutral-300 leading-relaxed pt-1">
                {cert.scope}
              </p>
              <p className="text-xs text-neutral-500">Site: {cert.site}</p>
            </div>
          </div>
        ))}
      </div>

      {/* FBR Certificate + Particulars */}
      <div className="rounded-3xl border border-white/10 bg-[#1A1A18] p-6 sm:p-10 space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D573]">
            Government of Pakistan · Federal Board of Revenue
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            FBR Tax Registration Certificate
          </h2>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-white p-3">
          <Image
            src={FBR_REGISTRATION.image}
            alt="FBR Online Verification System — Choice Printers"
            fill
            unoptimized
            sizes="1080px"
            className="object-contain"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm pt-2">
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
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-neutral-400">Registered Address</p>
            <p className="font-semibold text-white">{FBR_REGISTRATION.registeredAddress}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
