"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Download, Figma, Github, Server } from "lucide-react";
import { ProjectIconTile } from "@/components/PortfolioIcons";
import { Reveal } from "@/components/Reveal";
import { TiltFrame } from "@/components/TiltFrame";
import { projects, type ProjectCategory, type ProjectItem } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const ARCHIVE_FILTERS: Array<"All" | ProjectCategory> = ["All", "Full-Stack", "AI & ML"];

const FILTER_EMOJIS: Record<"All" | ProjectCategory, string> = {
  All: "✨",
  "Full-Stack": "🌐",
  "AI & ML": "🤖",
  "Mobile & IoT": "📱",
};

function ProjectLinksRow({ project }: { project: ProjectItem }) {
  const { links, title } = project;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5">
      {links.live ? (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[38px] items-center gap-1.5 border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
        >
          <span>Launch System</span>
          <span className="sr-only"> ({title})</span>
          <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ) : null}

      {links.github ? (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Source</span>
          <span className="sr-only"> ({title})</span>
        </a>
      ) : null}

      {links.githubFrontend ? (
        <a
          href={links.githubFrontend}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Client</span>
        </a>
      ) : null}

      {links.githubBackend ? (
        <a
          href={links.githubBackend}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Backend</span>
        </a>
      ) : null}

      {links.api ? (
        <a
          href={links.api}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
        >
          <Server className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Live API</span>
        </a>
      ) : null}

      {links.figma ? (
        <a
          href={links.figma}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
        >
          <Figma className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Figma</span>
        </a>
      ) : null}

      {links.download ? (
        <a
          href={links.download}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>APK v5.0</span>
        </a>
      ) : null}
    </div>
  );
}

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const flagship = projects.filter((p) => p.tier === "flagship");
  const archiveAll = projects.filter((p) => p.tier === "archive");
  const archive =
    filter === "All" ? archiveAll : archiveAll.filter((p) => p.category === filter);

  return (
    <div className="space-y-16">
      {/* Tier 1: Flagship Production Systems */}
      <section aria-labelledby="flagship-heading">
        <div className="mb-8 flex flex-col justify-between gap-2 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              01 // TIER 1 · LIVE PRODUCTION SYSTEMS
            </p>
            <h2
              id="flagship-heading"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-black sm:text-3xl"
            >
              Flagship Platforms
            </h2>
          </div>
          <p className="font-mono text-xs text-neutral-600">
            {flagship.length} Active Edge &amp; Applied AI Systems
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {flagship.map((project, idx) => (
            <Reveal key={project.id} variant="scale" delay={idx * 85} className="h-full">
              <TiltFrame tone="light" className="h-full">
                <article className="group flex h-full flex-col justify-between border border-neutral-200 bg-white transition-colors hover:border-black">
                <div>
                {/* Crisp 16:9 Live UI Preview */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-200 bg-neutral-950">
                  <Image
                    src={project.image}
                    alt={`${project.title} interface preview`}
                    width={960}
                    height={540}
                    className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                      {project.index} {"//"} {project.category}
                    </span>
                    <span className="border border-black bg-black px-2.5 py-0.5 font-mono text-[11px] tracking-wider text-white uppercase">
                      {project.status}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    {project.logo ? (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-200 bg-[#FAFAFA] p-1">
                        <Image
                          src={project.logo}
                          alt={`${project.title} icon`}
                          width={32}
                          height={32}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : project.iconKey ? (
                      <ProjectIconTile iconKey={project.iconKey} size="md" />
                    ) : null}
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-black">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs text-neutral-600">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-l border-neutral-300 pl-4 text-sm text-neutral-700">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  {/* Metrics Strip */}
                  <div className="mt-6 grid grid-cols-3 divide-x divide-neutral-200 border border-neutral-200 bg-[#FAFAFA]">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-3">
                        <p className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                          {m.label}
                        </p>
                        <p className="mt-1 font-mono text-xs font-semibold text-black sm:text-sm">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-neutral-200 bg-white px-2.5 py-1 font-mono text-[11px] text-neutral-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <ProjectLinksRow project={project} />
              </div>
              </article>
              </TiltFrame>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tier 2: Selected Engineering & ML Archive */}
      <section aria-labelledby="archive-heading">
        <Reveal variant="up">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                02 // TIER 2 · SELECTED ARCHIVE
              </p>
              <h2
                id="archive-heading"
                className="mt-1.5 text-2xl font-semibold tracking-tight text-black sm:text-3xl"
              >
                Engineering &amp; ML Systems
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter archive projects by category"
              className="flex flex-wrap gap-2"
            >
              {ARCHIVE_FILTERS.map((cat) => {
                const count =
                  cat === "All"
                    ? archiveAll.length
                    : archiveAll.filter((p) => p.category === cat).length;
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    aria-pressed={selected}
                    className={cn(
                      "min-h-[38px] cursor-pointer border px-4 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors",
                      selected
                        ? "border-black bg-black text-white"
                        : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black"
                    )}
                  >
                    <span aria-hidden="true" className="mr-1.5">
                      {FILTER_EMOJIS[cat]}
                    </span>
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
          {archive.map((project, idx) => (
            <Reveal
              key={project.id}
              variant="up"
              delay={(idx % 2) * 80}
              className="flex flex-col justify-between bg-white"
            >
              <article className="group flex h-full flex-col justify-between bg-white transition-colors hover:bg-[#FAFAFA]">
              <div>
                <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-200 bg-neutral-950">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    width={960}
                    height={540}
                    className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                      {project.index} {"//"} {project.category}
                    </span>
                    <span className="border border-neutral-300 px-2 py-0.5 font-mono text-[11px] tracking-wider text-neutral-700 uppercase">
                      {project.status}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2.5">
                    {project.logo ? (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center border border-neutral-200 bg-[#FAFAFA] p-0.5">
                        <Image
                          src={project.logo}
                          alt={`${project.title} logo`}
                          width={24}
                          height={24}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : project.iconKey ? (
                      <ProjectIconTile iconKey={project.iconKey} size="sm" />
                    ) : null}
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-black">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs text-neutral-600">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-neutral-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-neutral-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <ProjectLinksRow project={project} />
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
