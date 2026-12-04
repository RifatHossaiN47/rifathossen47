import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Film, FolderOpen, Github, Palette, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { HobbyIconTile } from "@/components/PortfolioIcons";
import { VideoShowcaseGrid } from "@/components/VideoShowcaseGrid";
import { creativeData } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Creative Studio",
  description:
    "Travel filmmaking with real YouTube previews, graphic design artwork gallery, editable vector sources, and chess outside software engineering — Md. Rifat Hossen.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  const { youtube, design, hobbies } = creativeData;

  return (
    <>
      <PageHeader
        eyebrow="05 // BEYOND CODE"
        title="Creative Studio"
        subtitle="Visual storytelling across wilderness travel films, open-source vector identity work, event branding posters, and tactical chess."
        actions={
          <div className="flex flex-wrap gap-2.5">
            <a
              href={youtube.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-white bg-white px-4 py-2 font-mono text-xs font-semibold tracking-wider text-black uppercase transition-colors hover:bg-neutral-200"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>YouTube Channel</span>
            </a>
            <a
              href={design.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/25 px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:border-white"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Design Repo</span>
            </a>
          </div>
        }
      />

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-16">
        {/* 1. Travel Filmmaking with Real Thumbnails & Inline Player */}
        <section aria-labelledby="films-heading">
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                <Film className="h-3.5 w-3.5 text-black" aria-hidden="true" />
                <span>01 // CINEMATOGRAPHY &amp; FIELD EXPEDITIONS</span>
              </p>
              <h2 id="films-heading" className="mt-1 text-2xl font-semibold tracking-tight">
                {youtube.channelName} ({youtube.channelHandle})
              </h2>
            </div>
            <p className="font-mono text-xs text-neutral-600">{youtube.focus}</p>
          </div>

          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-neutral-700">
            {youtube.description}
          </p>

          <VideoShowcaseGrid videos={youtube.featuredVideos} />

          <div className="mt-6 grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {youtube.skills.map((s) => (
              <div key={s.name} className="bg-[#FAFAFA] p-4">
                <p className="font-mono text-xs font-semibold text-black uppercase">{s.name}</p>
                <p className="mt-1 text-xs text-neutral-600">{s.tools}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Visual & Graphic Design Gallery + GitHub Source Collections */}
        <section aria-labelledby="design-heading" className="space-y-10">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                <Palette className="h-3.5 w-3.5 text-black" aria-hidden="true" />
                <span>02 // VECTOR ARTWORKS &amp; SOURCE ARCHIVE</span>
              </p>
              <h2 id="design-heading" className="mt-1 text-2xl font-semibold tracking-tight">
                Visual &amp; Graphic Design
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={design.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[38px] items-center gap-1.5 border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Explore Design Repo</span>
                <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`${design.githubUrl}/tree/main/Source-Files`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-neutral-300 bg-white px-4 py-2 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
              >
                <span>Raw Sources (.ai/.psd)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-neutral-700">
              {design.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {design.tools.map((tool) => (
                <span
                  key={tool}
                  className="border border-neutral-300 bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] text-black"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* 6 Real Design Artwork Previews */}
          <div>
            <p className="mb-4 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-black" aria-hidden="true" />
              <span>SELECTED VISUAL WORKS (6)</span>
            </p>
            <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-3">
              {design.featuredWorks.map((work) => (
                <a
                  key={work.title}
                  href={work.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-white transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <div className="aspect-[800/520] w-full overflow-hidden border-b border-neutral-200 bg-[#0c0c0c]">
                      <Image
                        src={work.image}
                        alt={work.title}
                        width={800}
                        height={520}
                        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                        <span>{work.category}</span>
                        <span>{work.tools}</span>
                      </div>
                      <h3 className="mt-2 text-base font-semibold tracking-tight text-black">
                        {work.title}
                      </h3>
                      <p className="mt-1 text-xs text-neutral-600">{work.clientOrContext}</p>
                      <p className="mt-2 text-xs leading-relaxed text-neutral-700">
                        {work.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-neutral-200 px-5 py-3 font-mono text-[11px] tracking-wider text-black uppercase">
                    <span>View Artwork on GitHub</span>
                    <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* All 6 Organized GitHub Folders */}
          <div>
            <p className="mb-4 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              <FolderOpen className="h-3.5 w-3.5 text-black" aria-hidden="true" />
              <span>ORGANIZED GITHUB REPOSITORY FOLDERS (6)</span>
            </p>
            <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-3">
              {design.categories.map((cat) => (
                <a
                  key={cat.folder}
                  href={cat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 uppercase">
                        <FolderOpen className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                        <span>/{cat.folder}</span>
                      </span>
                      <ArrowUpRight className="arrow-nudge h-4 w-4 text-neutral-500" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-black">{cat.name}</h3>
                    <p className="mt-2 text-sm text-neutral-700">{cat.description}</p>
                  </div>
                  <p className="mt-4 border-t border-neutral-200 pt-3 font-mono text-[11px] text-neutral-600">
                    {cat.highlights}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Disciplines Outside Software (Bespoke Chess Knight & Compass Icons) */}
        <section aria-labelledby="pursuits-heading">
          <div className="mb-6 border-b border-neutral-200 pb-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              03 // STRATEGY &amp; EXPLORATION
            </p>
            <h2 id="pursuits-heading" className="mt-1 text-2xl font-semibold tracking-tight">
              Ongoing Pursuits
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
            {hobbies.map((hobby) => (
              <article key={hobby.title} className="flex flex-col justify-between bg-white p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-4">
                    <HobbyIconTile iconKey={hobby.iconKey} />
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                        {hobby.subtitle}
                      </p>
                      <h3 className="mt-0.5 text-xl font-semibold text-black">{hobby.title}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                    {hobby.description}
                  </p>
                  <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-neutral-200 pt-4">
                    {hobby.highlights.map((h) => (
                      <div key={h.label}>
                        <dt className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                          {h.label}
                        </dt>
                        <dd className="mt-1 font-mono text-xs font-medium text-black">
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
                    className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                  >
                    <span>{hobby.linkText}</span>
                    <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
