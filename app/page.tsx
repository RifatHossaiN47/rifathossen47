import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  FileCheck2,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  MapPin,
} from "lucide-react";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { CopyButton } from "@/components/CopyButton";
import { Hero3DField } from "@/components/Hero3DField";
import { LatestPostsStrip } from "@/components/LatestPostsStrip";
import { ProjectIconTile } from "@/components/PortfolioIcons";
import { Reveal } from "@/components/Reveal";
import { TiltFrame } from "@/components/TiltFrame";
import {
  experiences,
  lifeMilestones,
  projects,
  publications,
  siteConfig,
} from "@/lib/portfolio-data";

const TELEMETRY_ICONS = [BookOpen, GraduationCap, Layers, Code2] as const;

export default function HomePage() {
  const { personal } = siteConfig;
  const flagshipProjects = projects.filter((p) => p.tier === "flagship");
  const featuredPapers = publications.slice(0, 3);
  const topVentures = experiences.slice(0, 2);

  return (
    <>
      {/* Band 1: Jet-Black Executive Hero with Live Interactive 3D Polyhedron Field */}
      <section className="hero-grid-bg relative overflow-hidden border-b border-white/15 bg-black text-white">
        <Hero3DField />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
                <MapPin className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                <span>
                  B.SC. IN CSE &middot; CUET &middot; DHAKA, BANGLADESH{" "}
                  <span aria-hidden="true">🇧🇩</span>
                </span>
              </p>

              <h1 className="hero-display mt-3 font-semibold text-white">
                {personal.name}
              </h1>

              <p className="mt-3 font-mono text-xs tracking-wider text-neutral-300 uppercase sm:text-sm">
                {personal.headline}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                {personal.bio} {personal.summary}
              </p>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  prefetch={false}
                  className="group inline-flex min-h-[44px] items-center gap-2 border border-white bg-white px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-black uppercase transition-colors hover:bg-neutral-200"
                >
                  <span>Explore Systems</span>
                  <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <Link
                  href="/research"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-black/80 px-5 py-2.5 font-mono text-xs tracking-wider text-white uppercase backdrop-blur-xs transition-colors hover:border-white"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Publications</span>
                </Link>

                <a
                  href={personal.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-black/80 px-5 py-2.5 font-mono text-xs tracking-wider text-neutral-200 uppercase backdrop-blur-xs transition-colors hover:border-white hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>

              {/* Verified Profile Directory Links */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-neutral-400">
                <a
                  href={personal.social.reveken}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>REVEKEN</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={personal.social.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Google Scholar</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Interactive 3D-Tilt Portrait Specimen Plate */}
            <div className="lg:col-span-4 lg:justify-self-end">
              <TiltFrame tone="dark">
                <div className="w-full max-w-[260px] border border-white/20 bg-neutral-950/95 p-2.5 shadow-2xl">
                  <div className="aspect-[10/11] overflow-hidden border border-white/10 bg-neutral-900">
                    <Image
                      src="/rifat.jpg"
                      alt="Portrait of Md. Rifat Hossen"
                      width={720}
                      height={783}
                      priority
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                    <span>CUET CSE &rsquo;20</span>
                    <span>DHAKA, BD</span>
                  </div>
                </div>
              </TiltFrame>
            </div>
          </div>

          {/* 4-Column Telemetry Strip */}
          <div className="mt-12 grid grid-cols-2 divide-x divide-y divide-white/15 border border-white/15 bg-black/90 backdrop-blur-xs lg:grid-cols-4 lg:divide-y-0">
            {personal.telemetry.map((item, idx) => {
              const Icon = TELEMETRY_ICONS[idx] ?? Code2;
              return (
                <div key={item.label} className="p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      <AnimatedMetric value={item.value} />
                    </p>
                    <Icon className="h-4 w-4 text-neutral-500" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <p className="mt-1 font-mono text-[11px] tracking-wider text-neutral-300 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 2: Personal Life Journey Timeline (White) */}
      <section className="border-b border-neutral-200 bg-white text-black">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
          <Reveal variant="up">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase">
                  01 // THE LIFE JOURNEY (2018 – 2026)
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Milestones &amp; Trajectory
                </h2>
              </div>
              <Link
                href="/experience"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
              >
                <span>Complete Dossier &amp; Certificates</span>
                <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-5">
            {lifeMilestones.map((m, idx) => (
              <li key={m.year} className="bg-[#FAFAFA] transition-colors hover:bg-white">
                <Reveal variant="up" delay={idx * 75} className="flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="border border-black bg-black px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                        {m.year}
                      </span>
                      <span className="text-lg leading-none" aria-hidden="true">
                        {m.emoji}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold tracking-tight text-black">
                      {m.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] text-neutral-600">{m.place}</p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-neutral-700">{m.summary}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Band 3: Selected Ventures & Experience (#FAFAFA) */}
      <section className="border-b border-neutral-200 bg-[#FAFAFA] text-black">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase">
                  02 // VENTURES &amp; LEADERSHIP
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Engineering Experience
                </h2>
              </div>
              <Link
                href="/experience"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
              >
                <span>Full Dossier</span>
                <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
            {topVentures.map((exp, idx) => (
              <Reveal
                key={exp.id}
                variant={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 80}
                className="flex flex-col justify-between bg-white"
              >
                <article className="flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                        {exp.index} {"//"} {exp.type}
                      </span>
                      <span className="border border-neutral-300 px-2 py-0.5 font-mono text-[11px] text-neutral-700">
                        {exp.period}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3.5">
                      {exp.logo ? (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-neutral-200 bg-[#FAFAFA] p-1.5">
                          <Image
                            src={exp.logo}
                            alt={exp.logoAlt || exp.company}
                            width={36}
                            height={36}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : null}
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-black">
                          {exp.company}
                        </h3>
                        <p className="font-mono text-xs text-neutral-600">{exp.role}</p>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-neutral-700">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="border border-neutral-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-neutral-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      {exp.verifyUrl ? (
                        <a
                          href={exp.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] tracking-wider text-neutral-600 uppercase hover:text-black hover:underline underline-offset-4"
                        >
                          <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Offer PDF</span>
                        </a>
                      ) : null}
                      {exp.website ? (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                        >
                          <span>Visit</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 4: Flagship Production Systems with Interactive 3D Tilt (White) */}
      <section className="border-b border-neutral-200 bg-white text-black">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase">
                  03 // SHIPPED SOFTWARE
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Flagship Systems
                </h2>
              </div>
              <Link
                href="/projects"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
              >
                <span>All 10 Projects</span>
                <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {flagshipProjects.map((proj, idx) => (
              <Reveal key={proj.id} variant="scale" delay={idx * 85} className="h-full">
                <TiltFrame tone="light" className="h-full">
                  <article className="group flex h-full flex-col justify-between border border-neutral-200 bg-white transition-colors hover:border-black hover:bg-[#FAFAFA]">
                    <div>
                      <div className="aspect-video w-full overflow-hidden border-b border-neutral-200 bg-neutral-950">
                        <Image
                          src={proj.image}
                          alt={`${proj.title} preview`}
                          width={960}
                          height={540}
                          className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                            {proj.index} {"//"} {proj.category}
                          </span>
                          <span className="border border-black bg-black px-2 py-0.5 font-mono text-[10px] tracking-wider text-white uppercase">
                            {proj.status}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-2.5">
                          {proj.logo ? (
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center border border-neutral-200 bg-[#FAFAFA] p-0.5">
                              <Image
                                src={proj.logo}
                                alt={`${proj.title} icon`}
                                width={24}
                                height={24}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          ) : proj.iconKey ? (
                            <ProjectIconTile iconKey={proj.iconKey} size="sm" />
                          ) : null}
                          <div>
                            <h3 className="text-xl font-semibold tracking-tight text-black">
                              {proj.title}
                            </h3>
                            <p className="font-mono text-xs text-neutral-600">{proj.subtitle}</p>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                          {proj.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-6 py-4 sm:px-7">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="border border-neutral-200 px-2 py-0.5 font-mono text-[11px] text-neutral-700"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {proj.links.live ? (
                        <a
                          href={proj.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                </TiltFrame>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 5: Selected Peer-Reviewed Research (Jet Black) */}
      <section className="border-b border-white/15 bg-black text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
                  04 // SPRINGER NATURE &amp; IEEE
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  <span aria-hidden="true">🔬 </span>
                  Selected Research
                </h2>
              </div>
              <Link
                href="/research"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-white uppercase hover:underline underline-offset-4"
              >
                <span>All Papers &amp; BibTeX</span>
                <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-white/15 border-t border-b border-white/15">
            {featuredPapers.map((paper, idx) => (
              <Reveal key={paper.id} variant="left" delay={idx * 75}>
                <article className="flex flex-col justify-between gap-4 py-6 lg:flex-row lg:items-center">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
                      <span className="border border-white bg-white px-2 py-0.5 font-semibold text-black">
                        {paper.code}
                      </span>
                      <span className="border border-white/25 px-2 py-0.5 text-neutral-200">
                        {paper.publisher}
                      </span>
                      <span className="inline-flex items-center gap-1 text-neutral-400">
                        <Award className="h-3 w-3" aria-hidden="true" />
                        <span>{paper.roleBadge}</span>
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-medium leading-snug text-white sm:text-lg">
                      {paper.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-neutral-400">{paper.venue}</p>
                  </div>

                  <div className="shrink-0">
                    <a
                      href={paper.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[38px] items-center gap-1.5 border border-white/25 px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-black"
                    >
                      <span>Official DOI</span>
                      <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: Journal & Life Notes + Compact Direct CTA (White) */}
      <section className="bg-white text-black">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase">
                  05 // JOURNAL &amp; LIFE NOTES
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <span aria-hidden="true">✍️ </span>
                  Thoughts, Travel, Milestones &amp; Tech
                </h2>
              </div>
              <Link
                href="/blog"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
              >
                <span>All Stories</span>
                <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <LatestPostsStrip />

          {/* Compact Executive Contact Strip */}
          <Reveal variant="scale" delay={60}>
            <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-black bg-[#FAFAFA] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                  COMMUNICATION
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-black">
                  <span aria-hidden="true">📬 </span>
                  Research collaborations, engineering &amp; conversations
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Direct line for academic research, systems architecture, or creative discussions.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <CopyButton
                  value={personal.email}
                  label="Copy Email"
                  copiedLabel="Copied"
                  variant="light"
                />
                <Link
                  href="/contact"
                  prefetch={false}
                  className="group inline-flex min-h-[38px] items-center gap-1.5 border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
                >
                  <span>Open Contact Form</span>
                  <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
