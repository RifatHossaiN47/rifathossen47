"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  Database,
  Eye,
  ExternalLink,
  FileCode2,
  GitMerge,
  MessageSquareText,
  Pin,
} from "lucide-react";
import { publications, type PublicationDomain } from "@/lib/portfolio-data";
import { CopyButton } from "@/components/CopyButton";
import { Reveal } from "@/components/Reveal";
import {
  getPaperCodeBadgeClass,
  getPublicationDomainBadgeClass,
  getPublisherBadgeClass,
} from "@/lib/ui-tones";
import { cn } from "@/lib/utils";

const FILTERS: Array<"All" | PublicationDomain> = [
  "All",
  "NLP",
  "Vision & XAI",
  "Multimodal",
  "Poster",
];

const DOMAIN_ICONS = {
  All: BookOpen,
  NLP: MessageSquareText,
  "Vision & XAI": Eye,
  Multimodal: GitMerge,
  Poster: Pin,
} as const;

export function ResearchExplorer() {
  const [activeDomain, setActiveDomain] = useState<"All" | PublicationDomain>("All");
  const [openBibtexId, setOpenBibtexId] = useState<string | null>(null);

  const filtered =
    activeDomain === "All"
      ? publications
      : publications.filter((p) => p.domain === activeDomain);

  return (
    <div>
      {/* Domain Filter Pills */}
      <div
        role="group"
        aria-label="Filter publications by domain"
        className="mb-10 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6"
      >
        {FILTERS.map((domain) => {
          const count =
            domain === "All"
              ? publications.length
              : publications.filter((p) => p.domain === domain).length;
          const selected = activeDomain === domain;
          const Icon = DOMAIN_ICONS[domain];
          return (
            <button
              key={domain}
              type="button"
              onClick={() => setActiveDomain(domain)}
              aria-pressed={selected}
              className={cn(
                "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                selected
                  ? "border-blue-600 bg-blue-600 text-white shadow-xs"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {domain} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Structured Publication Cards */}
      <div className="space-y-6">
        {filtered.map((paper, idx) => {
          const bibtexOpen = openBibtexId === paper.id;
          const isJournal = paper.venueType === "Q2 Journal";
          const pubLogo =
            paper.publisher === "Springer Nature"
              ? "/logos/springer-nature-logo.svg"
              : paper.publisher === "IEEE"
                ? "/logos/ieee-logo.svg"
                : "/logos/researchgate-logo.svg";
          return (
            <Reveal key={paper.id} variant="left" delay={Math.min(idx * 55, 220)}>
              <article
                className={cn(
                  "card-interactive rounded-xl border bg-white p-6 shadow-xs hover:shadow-md sm:p-8",
                  isJournal
                    ? "border-amber-300/80 ring-1 ring-amber-200/50 hover:border-amber-400"
                    : "border-slate-200 hover:border-blue-300"
                )}
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Left Metadata Rail */}
                  <div className="space-y-3 lg:col-span-3 lg:border-r lg:border-slate-100 lg:pr-5">
                    <div className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5">
                      <Image
                        src={pubLogo}
                        alt={paper.publisher}
                        width={108}
                        height={24}
                        className={
                          paper.publisher === "Springer Nature"
                            ? "h-3.5 w-auto object-contain"
                            : "h-5 w-auto object-contain"
                        }
                      />
                      {paper.publisher === "ResearchGate" ? (
                        <span className="text-xs font-semibold text-teal-800">ResearchGate</span>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-md border px-2.5 py-0.5 font-mono text-xs font-semibold ${getPaperCodeBadgeClass(paper.code)}`}
                      >
                        {paper.code}
                      </span>
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getPublisherBadgeClass(paper.publisher)}`}
                      >
                        {paper.publisher}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getPublicationDomainBadgeClass(paper.domain)}`}
                      >
                        {paper.domain}
                      </span>
                      <span className="font-mono text-xs font-medium text-slate-600">
                        {paper.year} &middot; {paper.venueType}
                      </span>
                    </div>

                    <p
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold",
                        paper.roleBadge.includes("First") || paper.roleBadge.includes("Q2")
                          ? "border-amber-200 bg-amber-50 text-amber-900"
                          : "border-slate-200 bg-slate-50 text-slate-800"
                      )}
                    >
                      <Award
                        className={cn(
                          "h-3.5 w-3.5 shrink-0",
                          paper.roleBadge.includes("First") || paper.roleBadge.includes("Q2")
                            ? "text-amber-600"
                            : "text-slate-500"
                        )}
                        aria-hidden="true"
                      />
                      <span>{paper.roleBadge}</span>
                    </p>

                    <p className="flex items-start gap-1.5 text-xs text-slate-600">
                      <Database
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                      <span>{paper.dataset}</span>
                    </p>
                  </div>

                  {/* Right Details Column */}
                  <div className="lg:col-span-9">
                    <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                      {paper.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-slate-700">{paper.authors}</p>
                    <p className="mt-1 text-xs font-medium text-blue-700">{paper.venue}</p>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600">{paper.summary}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {paper.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-slate-800"
                        >
                          {m}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
                      >
                        <span>Official DOI</span>
                        <span className="sr-only"> for {paper.title}</span>
                        <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {paper.codeUrl ? (
                        <a
                          href={paper.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Code</span>
                          <span className="sr-only"> for {paper.title}</span>
                        </a>
                      ) : null}

                      {paper.demoUrl ? (
                        <a
                          href={paper.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:border-emerald-400 hover:bg-emerald-100"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                          <span className="sr-only"> for {paper.title}</span>
                        </a>
                      ) : null}

                      {paper.arxivUrl ? (
                        <a
                          href={paper.arxivUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
                        >
                          <span>arXiv</span>
                          <span className="sr-only"> for {paper.title}</span>
                        </a>
                      ) : null}

                      <CopyButton
                        value={paper.bibtex}
                        label="Copy BibTeX"
                        copiedLabel="BibTeX Copied"
                        srContext={`for ${paper.code}: ${paper.title}`}
                        variant="light"
                      />

                      <button
                        type="button"
                        onClick={() => setOpenBibtexId(bibtexOpen ? null : paper.id)}
                        aria-expanded={bibtexOpen}
                        aria-controls={`bibtex-${paper.id}`}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
                      >
                        <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{bibtexOpen ? "Hide BibTeX" : "View BibTeX"}</span>
                      </button>

                      <span className="break-all font-mono text-xs text-slate-500 sm:break-normal">
                        doi:{paper.doi}
                      </span>
                    </div>

                    {bibtexOpen ? (
                      <div
                        id={`bibtex-${paper.id}`}
                        className="mt-4 overflow-x-auto rounded-lg border border-slate-800 bg-[#090B10] p-4"
                      >
                        <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-all text-slate-100">
                          {paper.bibtex}
                        </pre>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
