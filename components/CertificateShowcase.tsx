"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Award, Eye, ShieldCheck, Trees, X } from "lucide-react";
import { CERTIFICATIONS, FBR_REGISTRATION } from "@/lib/site-data";

interface CredentialItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  validity: string;
  image: string;
  accent: string;
  type: "fsc" | "oekotex" | "fbr";
}

const CREDENTIALS: CredentialItem[] = [
  {
    id: "fsc",
    badge: CERTIFICATIONS[0].code,
    title: "FSC® Chain-of-Custody",
    subtitle: "FSC-STD-40-004 V3-1 · FSC Mix & Recycled Printed Products",
    validity: CERTIFICATIONS[0].validity,
    image: CERTIFICATIONS[0].image,
    accent: "text-emerald-400",
    type: "fsc",
  },
  {
    id: "oekotex",
    badge: "OEKO-TEX® Standard 100",
    title: "Textile & Label Safety",
    subtitle: "Product Class I · Pigment, Woven, Satin & Twill Tapes",
    validity: CERTIFICATIONS[1].validity,
    image: CERTIFICATIONS[1].image,
    accent: "text-[#53A4CF]",
    type: "oekotex",
  },
  {
    id: "fbr",
    badge: `NTN / Reg. ${FBR_REGISTRATION.registrationNo}`,
    title: "FBR Active Taxpayer",
    subtitle: `Registered ${FBR_REGISTRATION.registeredOn} · ${FBR_REGISTRATION.taxOffice}`,
    validity: `Sales Tax Operative w.e.f. ${FBR_REGISTRATION.salesTaxEffective}`,
    image: FBR_REGISTRATION.image,
    accent: "text-[#F3D573]",
    type: "fbr",
  },
];

interface CertificateShowcaseProps {
  showStats?: boolean;
  showFullPageLink?: boolean;
}

export function CertificateShowcase({
  showStats = true,
  showFullPageLink = true,
}: CertificateShowcaseProps) {
  const [activeCert, setActiveCert] = useState<CredentialItem | null>(null);

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-[#161615] p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#53A4CF]">
              Track Record &amp; Proof of Authority
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Experience &amp; Verified Credentials
            </h3>
          </div>
          {showFullPageLink && (
            <Link
              href="/legal-and-certifications"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#53A4CF] transition-colors"
            >
              Full legal &amp; FBR details <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {showStats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { val: "15+ Years", label: "Packaging Industry Experience" },
              { val: "Since 2001", label: "FBR Registered Press" },
              { val: "12 Machines", label: "Prepress, Offset & Flexo" },
              { val: "FSC® + OEKO", label: "Certified Compliance" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#1A1A18] px-5 py-4"
              >
                <div className="text-xl sm:text-2xl font-bold text-white">
                  {stat.val}
                </div>
                <div className="mt-1 text-xs text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Compact Credential Cards (click to inspect full certificate) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CREDENTIALS.map((item) => {
            const Icon =
              item.type === "fsc"
                ? Trees
                : item.type === "oekotex"
                ? ShieldCheck
                : Award;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCert(item)}
                className="group relative overflow-hidden text-left rounded-2xl border border-white/10 bg-[#1A1A18] p-5 transition-all hover:border-white/25 hover:bg-[#20201E] flex flex-col justify-between gap-5 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#53A4CF] via-[#DA5B9B] to-[#F3D573] opacity-70 group-hover:opacity-100 transition-opacity"
                />
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white p-0.5 opacity-90 group-hover:opacity-100 transition-opacity">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>

                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-wider ${item.accent}`}>
                    {item.badge}
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-200 group-hover:text-white">
                  <Eye className="h-3.5 w-3.5" />
                  <span>View Certificate</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Full Certificate Inspection */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#161615] p-5 sm:p-7 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wider ${activeCert.accent}`}>
                  {activeCert.badge}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {activeCert.title}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {activeCert.validity}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="rounded-xl border border-white/15 p-2 text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative w-full aspect-[3/4] max-h-[68vh] rounded-2xl bg-white p-2 overflow-hidden">
              <Image
                src={activeCert.image}
                alt={activeCert.title}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
