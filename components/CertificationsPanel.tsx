"use client";

import { useState } from "react";
import { ArrowUpRight, FileCheck2, Github, ShieldCheck } from "lucide-react";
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

const CERT_EMOJIS: Record<"All" | CertificationItem["category"], string> = {
  All: "🏅",
  Conferences: "🎤",
  "Data & AI": "🤖",
  Development: "💻",
  Programming: "⚡",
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
      <div className="flex flex-col items-start justify-between gap-4 border border-black bg-[#FAFAFA] p-5 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-600 uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-black" aria-hidden="true" />
            <span>VERIFIABLE CREDENTIAL REPOSITORY</span>
          </p>
          <p className="mt-1 text-sm text-neutral-800">
            Every certificate PDF, IEEE/Springer presentation proof, and leadership appointment
            letter is publicly hosted for third-party verification.
          </p>
        </div>
        <a
          href={CERTIFICATIONS_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2 border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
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
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={selected}
              className={cn(
                "min-h-[36px] cursor-pointer border px-3.5 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors",
                selected
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black"
              )}
            >
              <span aria-hidden="true" className="mr-1.5">
                {CERT_EMOJIS[cat]}
              </span>
              {cat} ({count})
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
        {items.map((cert) => (
          <div
            key={`${cert.name}-${cert.year}`}
            className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-6"
          >
            <div>
              <p className="text-sm font-medium text-black">{cert.name}</p>
              <p className="mt-0.5 font-mono text-xs text-neutral-600">{cert.issuer}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
              {cert.score ? (
                <span className="border border-neutral-300 px-2 py-0.5 text-black">
                  Score: {cert.score}
                </span>
              ) : null}
              {cert.verifyId ? (
                <span className="border border-neutral-300 px-2 py-0.5 text-neutral-600">
                  ID: {cert.verifyId}
                </span>
              ) : null}
              <span className="border border-neutral-300 bg-[#FAFAFA] px-2 py-0.5 text-neutral-700">
                {cert.category}
              </span>
              <span className="border border-black bg-black px-2 py-0.5 text-white">
                {cert.year}
              </span>
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[30px] items-center gap-1.5 border border-black bg-white px-2.5 py-0.5 text-[11px] font-medium text-black transition-colors hover:bg-black hover:text-white"
              >
                <FileCheck2 className="h-3 w-3" aria-hidden="true" />
                <span>Verify PDF</span>
                <span className="sr-only"> for {cert.name}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
