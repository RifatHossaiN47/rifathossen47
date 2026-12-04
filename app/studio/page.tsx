import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { creativeData } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Creative Studio",
  description:
    "Travel filmmaking, landscape cinematography, vector branding, and tactical chess outside software engineering — Md. Rifat Hossen.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  const { youtube, design, hobbies } = creativeData;

  return (
    <>
      <PageHeader
        eyebrow="05 // BEYOND CODE"
        title="Creative Studio"
        subtitle="Visual storytelling across wilderness travel films, open-source vector identity work, and tactical chess outside core software engineering."
        actions={
          <a
            href={youtube.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-white bg-white px-4 py-2 font-mono text-xs font-semibold tracking-wider text-black uppercase transition-colors hover:bg-neutral-200"
          >
            <span>YouTube Channel</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        }
      />

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-16">
        {/* Travel Filmmaking */}
        <section aria-labelledby="films-heading">
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                01 // CINEMATOGRAPHY &amp; FIELD EXPEDITIONS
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

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
            {youtube.featuredVideos.map((video, idx) => (
              <article key={video.id} className="flex flex-col justify-between bg-white p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-neutral-500 uppercase">
                    <span>0{idx + 1} {"//"} {video.duration}</span>
                    <span>{video.year} &middot; {video.location}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-black">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {video.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-neutral-200 pt-4">
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                  >
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {youtube.skills.map((s) => (
              <div key={s.name} className="bg-[#FAFAFA] p-4">
                <p className="font-mono text-xs font-semibold text-black uppercase">{s.name}</p>
                <p className="mt-1 text-xs text-neutral-600">{s.tools}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Visual & Graphic Design Archive */}
        <section aria-labelledby="design-heading">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                02 // VECTOR &amp; MOTION ARCHIVE
              </p>
              <h2 id="design-heading" className="mt-1 text-2xl font-semibold tracking-tight">
                Visual &amp; Graphic Design
              </h2>
            </div>
            <a
              href={design.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
            >
              <span>GitHub Archive</span>
              <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-neutral-700">
            {design.description}
          </p>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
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
                    <span className="font-mono text-xs text-neutral-500 uppercase">
                      /{cat.folder}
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
        </section>

        {/* Disciplines Outside Software */}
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
                  <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                    {hobby.subtitle}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-black">{hobby.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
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
