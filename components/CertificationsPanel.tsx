"use client";

import { useState } from "react";
import { certificationsList, type CertificationItem } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | CertificationItem["category"]> = [
  "All",
  "Conferences",
  "Data & AI",
  "Development",
  "Programming",
];

export function CertificationsPanel() {
  const [category, setCategory] = useState<"All" | CertificationItem["category"]>("All");

  const items =
    category === "All"
      ? certificationsList
      : certificationsList.filter((c) => c.category === category);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter certifications by track"
        className="mb-6 flex flex-wrap gap-2"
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
              {cat} ({count})
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
        {items.map((cert) => (
          <div
            key={`${cert.name}-${cert.year}`}
            className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center sm:px-6"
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
