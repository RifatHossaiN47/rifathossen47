"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Brain,
  Download,
  Figma,
  Github,
  Globe,
  Layers,
  Server,
  Smartphone,
} from "lucide-react";
import { ProjectIconTile } from "@/components/PortfolioIcons";
import { Reveal } from "@/components/Reveal";
import { TiltFrame } from "@/components/TiltFrame";
import { projects, type ProjectCategory, type ProjectItem } from "@/lib/portfolio-data";
import {
  getProjectCategoryBadgeClass,
  getProjectStatusBadgeClass,
  isLiveStatus,
} from "@/lib/ui-tones";
import { cn } from "@/lib/utils";

const ARCHIVE_FILTERS: Array<"All" | ProjectCategory> = ["All", "Full-Stack", "AI & ML"];

const FILTER_ICONS = {
  All: Layers,
  "Full-Stack": Globe,
  "AI & ML": Brain,
  "Mobile & IoT": Smartphone,
} as const;

function ProjectLinksRow({ project }: { project: ProjectItem }) {
  const { links, title } = project;

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {links.live ? (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
        >
          {links.live.includes("huggingface.co") ? (
            <Image
              src="/logos/huggingface-logo.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="h-4 w-4 rounded-full bg-white p-0.5 object-contain"
            />
          ) : null}
          <span>Visit Live</span>
          <span className="sr-only"> ({title})</span>
          <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ) : null}

      {links.github ? (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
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
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Client</span>
          <span className="sr-only"> ({title})</span>
        </a>
      ) : null}

      {links.githubBackend ? (
        <a
          href={links.githubBackend}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Backend</span>
          <span className="sr-only"> ({title})</span>
        </a>
      ) : null}

      {links.api ? (
        <a
          href={links.api}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
        >
          <Server className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Live API</span>
          <span className="sr-only"> ({title})</span>
        </a>
      ) : null}

      {links.figma ? (
        <a
          href={links.figma}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
        >
          <Figma className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Figma</span>
          <span className="sr-only"> ({title})</span>
        </a>
      ) : null}

      {links.download ? (
        <a
          href={links.download}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:border-emerald-400 hover:bg-emerald-100"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>APK v5.0</span>
          <span className="sr-only"> ({title})</span>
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
        <div className="mb-8 flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Featured &middot; Live Now
            </p>
            <h2
              id="flagship-heading"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
            >
              Main Projects
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{flagship.length} Active Live Systems</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {flagship.map((project, idx) => {
            const live = isLiveStatus(project.status);
            const frameBg = project.imageBg === "light" ? "bg-white" : "bg-slate-950";
            return (
              <Reveal key={project.id} variant="scale" delay={idx * 75} className="h-full">
                <TiltFrame tone="light" className="h-full rounded-xl">
                  <article className="card-interactive group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-blue-300 hover:shadow-md">
                    <div>
                      <div
                        className={`relative aspect-video w-full overflow-hidden border-b border-slate-200 ${frameBg}`}
                      >
                        <Image
                          src={project.image}
                          alt={`${project.title} interface preview`}
                          width={960}
                          height={540}
                          className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getProjectCategoryBadgeClass(project.category)}`}
                          >
                            {project.category}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getProjectStatusBadgeClass(project.status)}`}
                          >
                            {live ? (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                aria-hidden="true"
                              />
                            ) : null}
                            <span>{project.status}</span>
                          </span>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                          {project.logo ? (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-1">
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
                            <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                              {project.title}
                            </h3>
                            <p className="text-xs font-medium text-slate-600">{project.subtitle}</p>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600">
                          {project.description}
                        </p>

                        <ul className="mt-4 space-y-2 border-l-2 border-blue-200 pl-4 text-sm text-slate-700">
                          {project.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>

                        {/* Metrics Strip — responsive single-row on mobile to prevent mid-word breaks */}
                        <div className="mt-6 grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-[#F8FAFC] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                          {project.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:block sm:p-3"
                            >
                              <p className="text-[11px] font-medium text-slate-500">{m.label}</p>
                              <p className="font-mono text-xs font-semibold text-slate-900 sm:mt-0.5 sm:text-sm">
                                {m.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-5 sm:px-7">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-700"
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
            );
          })}
        </div>
      </section>

      {/* Tier 2: Selected Engineering & ML Archive */}
      <section aria-labelledby="archive-heading">
        <Reveal variant="up">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                More Work
              </p>
              <h2
                id="archive-heading"
                className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
              >
                Other Web &amp; AI Projects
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
                const Icon = FILTER_ICONS[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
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
                      {cat} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {archive.map((project, idx) => {
            const live = isLiveStatus(project.status);
            return (
              <Reveal key={project.id} variant="up" delay={(idx % 2) * 75} className="h-full">
                <article className="card-interactive group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-blue-300 hover:shadow-md">
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-950">
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        width={960}
                        height={540}
                        className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getProjectCategoryBadgeClass(project.category)}`}
                        >
                          {project.category}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getProjectStatusBadgeClass(project.status)}`}
                        >
                          {live ? (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                              aria-hidden="true"
                            />
                          ) : null}
                          <span>{project.status}</span>
                        </span>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2.5">
                        {project.logo ? (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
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
                          <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                            {project.title}
                          </h3>
                          <p className="text-xs font-medium text-slate-600">{project.subtitle}</p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <ProjectLinksRow project={project} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
