"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Brain,
  Code2,
  FileCheck2,
  Github,
  Laptop,
  Mic,
  ShieldCheck,
} from "lucide-react";
import {
  CERTIFICATIONS_REPO_URL,
  certificationsList,
  type CertificationItem,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | CertificationItem["category"]> = [
  "All",
  "Conferences",
  "Data & AI",
  "Development",
  "Programming",
];

const CERT_ICONS = {
  All: Award,
  Conferences: Mic,
  "Data & AI": Brain,
  Development: Laptop,
  Programming: Code2,
} as const;

const CERT_BADGE_TONE: Record<CertificationItem["category"], string> = {
  Conferences: "border-amber-200 bg-amber-50 text-amber-800",
  "Data & AI": "border-violet-200 bg-violet-50 text-violet-700",
  Development: "border-blue-200 bg-blue-50 text-blue-700",
  Programming: "border-teal-200 bg-teal-50 text-teal-800",
};

export function CertificationsPanel() {
  const [category, setCategory] = useState<"All" | CertificationItem["category"]>("All");

  const items =
    category === "All"
      ? certificationsList
      : certificationsList.filter((c) => c.category === category);

  return (
    <div className="space-y-6">
      {/* Top Verification Repository Banner */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>Certificates &amp; Proof</span>
          </p>
          <p className="mt-1 text-sm text-slate-700">
            Every certificate PDF, IEEE/Springer conference presentation, and award letter is
            publicly available on GitHub so anyone can verify them easily.
          </p>
        </div>
        <a
          href={CERTIFICATIONS_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Verify All on GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div
        role="group"
        aria-label="Filter certifications by track"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? certificationsList.length
              : certificationsList.filter((c) => c.category === cat).length;
          const selected = category === cat;
          const Icon = CERT_ICONS[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={selected}
              className={cn(
                "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                selected
                  ? "border-blue-600 bg-blue-600 text-white shadow-xs"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {cat} ({count})
              </span>
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        {items.map((cert) => {
          const FallbackIcon = CERT_ICONS[cert.category];
          return (
            <div
              key={`${cert.name}-${cert.year}`}
              className="group flex flex-col justify-between gap-3 p-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:px-6"
            >
              <div className="flex items-center gap-3.5">
                {cert.logo ? (
                  <div className="crest-tile flex h-9 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs">
                    <Image
                      src={cert.logo}
                      alt={cert.logoAlt || cert.issuer}
                      width={32}
                      height={24}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ) : (
                  <div
                    className={`flex h-9 w-11 shrink-0 items-center justify-center rounded-lg border ${CERT_BADGE_TONE[cert.category]}`}
                    aria-hidden="true"
                  >
                    <FallbackIcon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-900">{cert.name}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{cert.issuer}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {cert.score ? (
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-900">
                    Score: {cert.score}
                  </span>
                ) : null}
                {cert.verifyId ? (
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                    ID: {cert.verifyId}
                  </span>
                ) : null}
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${CERT_BADGE_TONE[cert.category]}`}
                >
                  {cert.category}
                </span>
                <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-800">
                  {cert.year}
                </span>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/pdf inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition-colors hover:border-emerald-400 hover:bg-emerald-100"
                >
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Verify PDF</span>
                  <span className="sr-only"> for {cert.name}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
