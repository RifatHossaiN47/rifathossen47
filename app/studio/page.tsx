import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Film, FolderOpen, Github, Palette, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { HobbyIconTile } from "@/components/PortfolioIcons";
import { Reveal } from "@/components/Reveal";
import { StudioDesignGallery } from "@/components/StudioDesignGallery";
import { VideoShowcaseGrid } from "@/components/VideoShowcaseGrid";
import { creativeData } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Creative Studio",
  description:
    "Travel filmmaking with real YouTube previews, interactive graphic design lightbox gallery, editable vector sources, and chess — Md. Rifat Hossen.",
  alternates: { canonical: "/studio" },
};

const DESIGN_TOOL_BADGES: Record<string, { code: string; bg: string; text: string; border: string }> = {
  "Adobe Illustrator": { code: "Ai", bg: "bg-[#330000]", text: "text-[#FF9A00]", border: "border-[#FF9A00]/60" },
  "Adobe Photoshop": { code: "Ps", bg: "bg-[#001E36]", text: "text-[#31A8FF]", border: "border-[#31A8FF]/60" },
  "After Effects": { code: "Ae", bg: "bg-[#00005B]", text: "text-[#9999FF]", border: "border-[#9999FF]/60" },
  "Premiere Pro": { code: "Pr", bg: "bg-[#00005B]", text: "text-[#9999FF]", border: "border-[#9999FF]/60" },
  Figma: { code: "Fg", bg: "bg-[#1E1E1E]", text: "text-[#0ACF83]", border: "border-[#0ACF83]/60" },
};

export default function StudioPage() {
  const { youtube, design, hobbies } = creativeData;

  return (
    <>
      <PageHeader
        eyebrow="Beyond Code"
        title="Creative Studio"
        subtitle="A personal corner for the things I enjoy outside software—travel films from across Bangladesh, graphic design & logos, and chess."
        actions={
          <div className="flex flex-wrap gap-2.5">
            <a
              href={youtube.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>YouTube Channel</span>
            </a>
            <a
              href={design.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/8 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-blue-400 hover:bg-white/15"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Design Repo</span>
            </a>
          </div>
        }
      />

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-16">
        {/* 1. Travel Filmmaking */}
        <section aria-labelledby="films-heading">
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Travel Films &amp; Storytelling</span>
              </p>
              <h2 id="films-heading" className="mt-1 flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-slate-900">
                <Image
                  src="/logos/youtube-logo.svg"
                  alt=""
                  width={28}
                  height={20}
                  aria-hidden="true"
                  className="h-5 w-7 shrink-0 object-contain"
                />
                <span>
                  {youtube.channelName} ({youtube.channelHandle})
                </span>
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-600">{youtube.focus}</p>
          </div>

          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-slate-600">
            {youtube.description}
          </p>

          <VideoShowcaseGrid videos={youtube.featuredVideos} />

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {youtube.skills.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <p className="text-xs font-semibold text-slate-900">{s.name}</p>
                <p className="mt-1 text-xs text-slate-600">{s.tools}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Visual & Graphic Design Gallery */}
        <Reveal variant="left">
          <section aria-labelledby="design-heading" className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-violet-700 uppercase">
                  <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Logos, Posters &amp; Design Files</span>
                </p>
                <h2 id="design-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                  Visual &amp; Graphic Design
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={design.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Explore Design Repo</span>
                  <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`${design.githubUrl}/tree/main/Source-Files`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
                >
                  <span>Raw Sources (.ai / .psd)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                {design.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {design.tools.map((tool) => {
                  const badge = DESIGN_TOOL_BADGES[tool];
                  return (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] py-1 pr-2.5 pl-1.5 text-xs font-medium text-slate-800 shadow-2xs"
                    >
                      {badge ? (
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-6 w-6 items-center justify-center rounded border font-mono text-[10px] font-bold ${badge.bg} ${badge.text} ${badge.border}`}
                        >
                          {badge.code}
                        </span>
                      ) : null}
                      <span>{tool}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>Selected Visual Works (6) &mdash; Click any card to inspect fullscreen</span>
              </p>
              <StudioDesignGallery works={design.featuredWorks} />
            </div>

            <div>
              <p className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
                <FolderOpen className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>Organized GitHub Repository Folders (6)</span>
              </p>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {design.categories.map((cat) => (
                  <a
                    key={cat.folder}
                    href={cat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-300 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                          <FolderOpen className="h-3 w-3" aria-hidden="true" />
                          <span>/{cat.folder}</span>
                        </span>
                        <ArrowUpRight
                          className="arrow-nudge h-4 w-4 text-slate-400 group-hover:text-blue-600"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-slate-900">{cat.name}</h3>
                      <p className="mt-2 text-sm text-slate-600">{cat.description}</p>
                    </div>
                    <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500">
                      {cat.highlights}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* 3. Disciplines Outside Software */}
        <Reveal variant="up">
          <section aria-labelledby="pursuits-heading">
            <div className="mb-6 border-b border-slate-200 pb-4">
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
                Life Beyond Code
              </p>
              <h2 id="pursuits-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                Outside of Tech
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {hobbies.map((hobby) => (
                <article
                  key={hobby.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-300 hover:shadow-md sm:p-7"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      {hobby.iconKey === "chess" ? (
                        <div className="crest-tile flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime-200 bg-lime-50 p-2 shadow-2xs">
                          <Image
                            src="/logos/chessdotcom-logo.svg"
                            alt="Chess.com Emblem"
                            width={28}
                            height={28}
                            className="h-7 w-7 object-contain"
                          />
                        </div>
                      ) : (
                        <HobbyIconTile iconKey={hobby.iconKey} />
                      )}
                      <div>
                        <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                          {hobby.subtitle}
                        </p>
                        <h3 className="mt-0.5 text-xl font-semibold text-slate-900">
                          {hobby.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {hobby.description}
                    </p>
                    <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
                      {hobby.highlights.map((h) => (
                        <div key={h.label}>
                          <dt className="text-[11px] font-medium text-slate-500">{h.label}</dt>
                          <dd className="mt-0.5 font-mono text-xs font-semibold text-slate-900">
                            {h.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="mt-6">
                    <a
                      href={hobby.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                    >
                      {hobby.iconKey === "compass" ? (
                        <Image
                          src="/logos/youtube-logo.svg"
                          alt=""
                          width={16}
                          height={12}
                          aria-hidden="true"
                          className="h-3 w-4 object-contain"
                        />
                      ) : null}
                      <span>{hobby.linkText}</span>
                      <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
