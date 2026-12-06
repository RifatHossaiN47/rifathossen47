"use client";

import { useState } from "react";
import { ArrowUpRight, Award, Code2, Database, ExternalLink, FileCode2 } from "lucide-react";
import { publications, type PublicationDomain } from "@/lib/portfolio-data";
import { CopyButton } from "@/components/CopyButton";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const FILTERS: Array<"All" | PublicationDomain> = ["All", "NLP", "Vision & XAI", "Multimodal", "Poster"];

const DOMAIN_EMOJIS: Record<"All" | PublicationDomain, string> = {
  All: "📚",
  NLP: "🗣️",
  "Vision & XAI": "👁️",
  Multimodal: "🔀",
  Poster: "📌",
};

export function ResearchExplorer() {
  const [activeDomain, setActiveDomain] = useState<"All" | PublicationDomain>("All");
  const [openBibtexId, setOpenBibtexId] = useState<string | null>(null);

  const filtered =
    activeDomain === "All"
      ? publications
      : publications.filter((p) => p.domain === activeDomain);

  return (
    <div>
      {/* Monochrome Domain Filter */}
      <div
        role="group"
        aria-label="Filter publications by domain"
        className="mb-10 flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-6"
      >
        {FILTERS.map((domain) => {
          const count =
            domain === "All"
              ? publications.length
              : publications.filter((p) => p.domain === domain).length;
          const selected = activeDomain === domain;
          return (
            <button
              key={domain}
              type="button"
              onClick={() => setActiveDomain(domain)}
              aria-pressed={selected}
              className={cn(
                "min-h-[38px] cursor-pointer border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
                selected
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black"
              )}
            >
              <span aria-hidden="true" className="mr-1.5">
                {DOMAIN_EMOJIS[domain]}
              </span>
              {domain} ({count})
            </button>
          );
        })}
      </div>

      {/* Editorial Index */}
      <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
        {filtered.map((paper, idx) => {
          const bibtexOpen = openBibtexId === paper.id;
          return (
            <Reveal key={paper.id} variant="left" delay={Math.min(idx * 60, 240)}>
              <article className="py-9 sm:py-10">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block border border-black bg-black px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-white uppercase">
                        {paper.code}
                      </span>
                      <span className="inline-block border border-neutral-300 px-2.5 py-0.5 font-mono text-xs tracking-wider text-black uppercase">
                        {paper.publisher}
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-xs tracking-wider text-neutral-600 uppercase">
                      {paper.year} &middot; {paper.venueType}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-black">
                      <Award className="h-3.5 w-3.5 shrink-0 text-neutral-600" aria-hidden="true" />
                      <span>{paper.roleBadge}</span>
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 font-mono text-[11px] text-neutral-500">
                      <Database className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{paper.dataset}</span>
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    <h2 className="text-xl font-semibold tracking-tight text-black sm:text-2xl">
                      {paper.title}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-700">{paper.authors}</p>
                    <p className="mt-1 font-mono text-xs text-neutral-600">{paper.venue}</p>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-700">{paper.summary}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {paper.metrics.map((m) => (
                        <span
                          key={m}
                          className="border border-neutral-300 bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-black"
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
                        className="group inline-flex min-h-[36px] items-center gap-1.5 border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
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
                          className="inline-flex min-h-[36px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      ) : null}

                      {paper.demoUrl ? (
                        <a
                          href={paper.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}

                      {paper.arxivUrl ? (
                        <a
                          href={paper.arxivUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
                        >
                          <span>arXiv</span>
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
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
                      >
                        <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{bibtexOpen ? "Hide BibTeX" : "View BibTeX"}</span>
                      </button>

                      <span className="break-all font-mono text-xs text-neutral-500 sm:break-normal">
                        doi:{paper.doi}
                      </span>
                    </div>

                    {bibtexOpen ? (
                      <div
                        id={`bibtex-${paper.id}`}
                        className="mt-4 overflow-x-auto border border-black bg-[#0a0a0a] p-4"
                      >
                        <pre className="font-mono text-xs leading-relaxed text-neutral-100 whitespace-pre-wrap break-all">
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
