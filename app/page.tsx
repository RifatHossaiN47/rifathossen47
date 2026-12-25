import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  FileCheck2,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { CopyButton } from "@/components/CopyButton";
import { Hero3DField } from "@/components/Hero3DField";
import { LatestPostsStrip } from "@/components/LatestPostsStrip";
import { ProjectIconTile } from "@/components/PortfolioIcons";
import { Reveal } from "@/components/Reveal";
import { TiltFrame } from "@/components/TiltFrame";
import {
  corePillars,
  experiences,
  institutionStrip,
  lifeMilestones,
  projects,
  publications,
  siteConfig,
} from "@/lib/portfolio-data";
import {
  getPaperCodeBadgeClass,
  getProjectCategoryBadgeClass,
  getProjectStatusBadgeClass,
  getPublisherBadgeClass,
  isLiveStatus,
} from "@/lib/ui-tones";

const TELEMETRY_STYLES = [
  {
    Icon: BookOpen,
    iconBox: "border-amber-400/25 bg-amber-500/15 text-amber-300",
  },
  {
    Icon: GraduationCap,
    iconBox: "border-blue-400/25 bg-blue-500/15 text-blue-300",
  },
  {
    Icon: Layers,
    iconBox: "border-emerald-400/25 bg-emerald-500/15 text-emerald-300",
  },
  {
    Icon: Code2,
    iconBox: "border-teal-400/25 bg-teal-500/15 text-teal-300",
  },
] as const;

const PILLAR_STYLES = {
  blue: {
    Icon: Layers,
    topBar: "bg-blue-600",
    iconBox: "border-blue-200 bg-blue-50 text-blue-700",
    metricBadge: "border-blue-200 bg-blue-50 text-blue-700",
  },
  violet: {
    Icon: Brain,
    topBar: "bg-violet-600",
    iconBox: "border-violet-200 bg-violet-50 text-violet-700",
    metricBadge: "border-violet-200 bg-violet-50 text-violet-700",
  },
  teal: {
    Icon: Cpu,
    topBar: "bg-teal-600",
    iconBox: "border-teal-200 bg-teal-50 text-teal-700",
    metricBadge: "border-teal-200 bg-teal-50 text-teal-800",
  },
} as const;

const MILESTONE_STYLES = [
  {
    yearBadge: "border-emerald-200 bg-emerald-50 text-emerald-800",
    dot: "bg-emerald-500",
  },
  {
    yearBadge: "border-sky-200 bg-sky-50 text-sky-800",
    dot: "bg-sky-500",
  },
  {
    yearBadge: "border-blue-200 bg-blue-50 text-blue-800",
    dot: "bg-blue-600",
  },
  {
    yearBadge: "border-violet-200 bg-violet-50 text-violet-800",
    dot: "bg-violet-500",
  },
  {
    yearBadge: "border-amber-200 bg-amber-50 text-amber-900",
    dot: "bg-amber-500",
  },
] as const;

function staggerStyle(ms: number): CSSProperties {
  return { "--hero-delay": `${ms}ms` } as CSSProperties;
}

export default function HomePage() {
  const { personal } = siteConfig;
  const flagshipProjects = projects.filter((p) => p.tier === "flagship");
  const featuredPapers = publications.slice(0, 3);
  const topVentures = experiences.slice(0, 2);

  return (
    <>
      {/* Band 1: Obsidian & Cobalt Executive Hero */}
      <section className="hero-grid-bg relative overflow-hidden border-b border-white/10 text-white">
        <Hero3DField />
        <div
          className="hero-ambient-orb -top-20 right-[8%] h-80 w-80 sm:h-96 sm:w-96"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-11 pb-14 sm:px-8 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-22">
          <div className="grid grid-cols-1 items-center gap-9 md:grid-cols-12 md:gap-8 lg:gap-10">
            <div className="md:col-span-8">
              <div
                className="hero-stagger flex flex-wrap items-center gap-2.5"
                style={staggerStyle(0)}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="live-dot" aria-hidden="true" />
                  <span>Open to Research &amp; Engineering Collaboration</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>Dhaka, Bangladesh</span>
                </span>
              </div>

              <h1
                className="hero-display hero-stagger mt-5 font-semibold text-white"
                style={staggerStyle(60)}
              >
                {personal.name}
              </h1>

              <p
                className="hero-stagger mt-3 text-base font-medium text-blue-300 sm:text-lg"
                style={staggerStyle(110)}
              >
                Systems Engineer &middot; AI Researcher &middot; Founding Architect at REVEKEN
              </p>

              <p
                className="hero-stagger mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
                style={staggerStyle(160)}
              >
                {personal.shortPitch}
              </p>

              {/* Clear CTA Hierarchy */}
              <div
                className="hero-stagger mt-7 flex flex-wrap items-center gap-3"
                style={staggerStyle(210)}
              >
                <Link
                  href="/projects"
                  prefetch={false}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-blue-500"
                >
                  <span>Explore Live Projects</span>
                  <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={personal.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-slate-950"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>

                <Link
                  href="/research"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white"
                >
                  <BookOpen className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>6 Publications</span>
                </Link>
              </div>

              {/* Verified Profile Directory Links */}
              <div
                className="hero-stagger mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400"
                style={staggerStyle(260)}
              >
                <a
                  href={personal.social.reveken}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-300"
                >
                  <Globe className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>REVEKEN</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-300"
                >
                  <Github className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={personal.social.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-300"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>Google Scholar</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-300"
                >
                  <Linkedin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Interactive 3D-Tilt Portrait Plate Harmonized with Cobalt Glow */}
            <div
              className="hero-stagger mx-auto w-full max-w-[264px] md:col-span-4 md:mx-0 md:ml-auto"
              style={staggerStyle(140)}
            >
              <TiltFrame tone="dark" className="rounded-2xl">
                <div className="rounded-2xl border border-blue-400/25 bg-[#111520]/95 p-3 shadow-2xl shadow-blue-950/50">
                  <div className="aspect-[10/11] overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                    <Image
                      src="/rifat.jpg"
                      alt="Md. Rifat Hossen at IEEE ECCE 2025, CUET"
                      width={720}
                      height={783}
                      priority
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-1.5 px-0.5 text-[11px] lg:text-xs">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-white">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-white p-0.5">
                        <Image
                          src="/logos/cuet-logo.svg"
                          alt=""
                          width={18}
                          height={18}
                          aria-hidden="true"
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span>CUET CSE</span>
                    </span>
                    <span className="whitespace-nowrap rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-200 lg:text-[11px]">
                      3.60 / 4.00
                    </span>
                  </div>
                </div>
              </TiltFrame>
            </div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-11 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {personal.telemetry.map((item, idx) => {
              const style = TELEMETRY_STYLES[idx] ?? TELEMETRY_STYLES[3];
              const Icon = style.Icon;
              return (
                <div
                  key={item.label}
                  className="card-interactive rounded-xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-xs hover:border-blue-400/40 hover:bg-white/[0.07] sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      <AnimatedMetric value={item.value} />
                    </p>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${style.iconBox}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-slate-200 sm:text-sm">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 1.5: Instant-Scan Official Institutions, Publishers & Ventures Strip */}
      <section
        aria-label="Academic institutions, publishers, and ventures"
        className="border-b border-slate-200 bg-white text-slate-900"
      >
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Alma Mater, Publishers &amp; Ventures — Verified Track Record
            </p>
            <span className="font-mono text-[11px] text-slate-500">
              SHKSC &rarr; Dhaka College &rarr; CUET &rarr; Springer / IEEE &rarr; REVEKEN
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {institutionStrip.map((inst, idx) => (
              <Link
                key={inst.id}
                href={inst.href || "/experience"}
                prefetch={false}
                className={`group card-interactive flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] px-2.5 py-3 text-center hover:border-blue-300 hover:bg-white hover:shadow-xs ${
                  idx === institutionStrip.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="crest-tile flex h-11 w-full max-w-[104px] items-center justify-center rounded-lg border border-slate-200/80 bg-white px-2 py-1.5 shadow-2xs">
                  <Image
                    src={inst.logo}
                    alt={inst.logoAlt}
                    width={84}
                    height={36}
                    className={
                      inst.logoClass
                        ? `${inst.logoClass} max-w-full object-contain`
                        : "h-8 w-8 object-contain"
                    }
                  />
                </div>
                <div className="mt-2 min-w-0 w-full">
                  <p className="truncate text-xs font-semibold text-slate-900 group-hover:text-blue-700">
                    {inst.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">{inst.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Recruiter "At a Glance" — Core Strengths & Tech Stack */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] text-slate-900">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  At a Glance
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Core Engineering &amp; Research Focus
                </h2>
              </div>
              <Link
                href="/experience#skills"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
              >
                <span>Full Stack &amp; DSA Profile</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {corePillars.map((pillar, idx) => {
              const style = PILLAR_STYLES[pillar.accent];
              const Icon = style.Icon;
              return (
                <Reveal key={pillar.id} variant="up" delay={idx * 70} className="h-full">
                  <div className="card-interactive relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md lg:p-6">
                    <div
                      className={`absolute inset-x-0 top-0 h-1 ${style.topBar}`}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${style.iconBox}`}
                          aria-hidden="true"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${style.metricBadge}`}
                        >
                          {pillar.metric}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                      {pillar.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Flagship Live Production Systems (Pure White) */}
      <section className="border-b border-slate-200 bg-white text-slate-900">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  Shipped Software
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Flagship Live Systems
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Production platforms actively deployed and used across education, transit, and clinical AI.
                </p>
              </div>
              <Link
                href="/projects"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
              >
                <span>Explore All 10 Projects</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {flagshipProjects.map((proj, idx) => {
              const live = isLiveStatus(proj.status);
              const frameBg = proj.imageBg === "light" ? "bg-white" : "bg-slate-950";
              return (
                <Reveal key={proj.id} variant="scale" delay={idx * 75} className="h-full">
                  <TiltFrame tone="light" className="h-full rounded-xl">
                    <article className="card-interactive group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-blue-300 hover:shadow-md">
                      <div>
                        <div
                          className={`aspect-video w-full overflow-hidden border-b border-slate-200 ${frameBg}`}
                        >
                          <Image
                            src={proj.image}
                            alt={`${proj.title} preview`}
                            width={960}
                            height={540}
                            className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getProjectCategoryBadgeClass(proj.category)}`}
                            >
                              {proj.category}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getProjectStatusBadgeClass(proj.status)}`}
                            >
                              {live ? (
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                  aria-hidden="true"
                                />
                              ) : null}
                              <span>{proj.status}</span>
                            </span>
                          </div>

                          <div className="mt-4 flex items-center gap-3">
                            {proj.logo ? (
                              <div className="crest-tile flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-1">
                                <Image
                                  src={proj.logo}
                                  alt={`${proj.title} icon`}
                                  width={28}
                                  height={28}
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            ) : proj.iconKey ? (
                              <ProjectIconTile iconKey={proj.iconKey} size="sm" />
                            ) : null}
                            <div>
                              <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                                {proj.title}
                              </h3>
                              <p className="text-xs font-medium text-slate-600">{proj.subtitle}</p>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {proj.description}
                          </p>

                          {/* Scannable Impact Highlights */}
                          <div className="mt-4 grid grid-cols-1 divide-y divide-slate-200/80 rounded-lg border border-slate-200/80 bg-[#F8FAFC] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                            {proj.metrics.map((m) => (
                              <div
                                key={m.label}
                                className="flex items-center justify-between gap-2 px-3 py-2 sm:block"
                              >
                                <p className="text-[11px] font-medium text-slate-500">{m.label}</p>
                                <p className="font-mono text-xs font-semibold text-slate-900 sm:mt-0.5">
                                  {m.value}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {proj.tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700"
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
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-800"
                          >
                            <span>Launch Live</span>
                            <span className="sr-only"> ({proj.title})</span>
                            <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </article>
                  </TiltFrame>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Selected Peer-Reviewed Research (Obsidian Dark Band with Official Publisher Emblems) */}
      <section className="hero-grid-bg border-b border-white/10 text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>Peer-Reviewed Science</span>
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Selected Research &amp; Publications
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  Springer Nature (Scopus Q2 Journal) and IEEE conference papers with open GitHub codebases.
                </p>
              </div>
              <Link
                href="/research"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 transition-colors hover:text-white"
              >
                <span>All 6 Papers &amp; BibTeX</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-4">
            {featuredPapers.map((paper, idx) => {
              const pubLogo =
                paper.publisher === "Springer Nature"
                  ? "/logos/springer-nature-logo.svg"
                  : paper.publisher === "IEEE"
                    ? "/logos/ieee-logo.svg"
                    : null;
              return (
                <Reveal key={paper.id} variant="left" delay={idx * 70}>
                  <article className="card-interactive flex flex-col justify-between gap-5 rounded-xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xs hover:border-blue-400/45 hover:bg-white/[0.07] lg:flex-row lg:items-center">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${getPaperCodeBadgeClass(paper.code, "dark")}`}
                        >
                          {paper.code}
                        </span>
                        {pubLogo ? (
                          <span className="inline-flex h-7 items-center rounded-md bg-white px-2.5 py-1 shadow-2xs">
                            <Image
                              src={pubLogo}
                              alt={paper.publisher}
                              width={88}
                              height={20}
                              className={
                                paper.publisher === "Springer Nature"
                                  ? "h-3.5 w-auto object-contain"
                                  : "h-4.5 w-auto object-contain"
                              }
                            />
                          </span>
                        ) : (
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getPublisherBadgeClass(paper.publisher, "dark")}`}
                          >
                            {paper.publisher}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-200">
                          <Award className="h-3 w-3 text-amber-300" aria-hidden="true" />
                          <span>{paper.roleBadge}</span>
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-semibold leading-snug text-white sm:text-lg">
                        {paper.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-300">{paper.venue}</p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {paper.metrics.slice(0, 3).map((metric) => (
                          <span
                            key={metric}
                            className="rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/8 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-400 hover:bg-blue-600"
                      >
                        <span>Official DOI</span>
                        <span className="sr-only"> for {paper.title}</span>
                        <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 5: Ventures & Engineering Leadership (#F8FAFC) */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] text-slate-900">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ventures &amp; Leadership</span>
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Engineering Experience
                </h2>
              </div>
              <Link
                href="/experience"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
              >
                <span>Complete Experience &amp; Certificates</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {topVentures.map((exp, idx) => (
              <Reveal
                key={exp.id}
                variant={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 75}
                className="h-full"
              >
                <article className="card-interactive group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-300 hover:shadow-md sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                          exp.type === "Venture"
                            ? "border-blue-200 bg-blue-50 text-blue-700"
                            : "border-teal-200 bg-teal-50 text-teal-800"
                        }`}
                      >
                        {exp.badge}
                      </span>
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                        {exp.period}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3.5">
                      {exp.logo ? (
                        <div className="crest-tile flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs">
                          <Image
                            src={exp.logo}
                            alt={exp.logoAlt || exp.company}
                            width={38}
                            height={38}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : null}
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                          {exp.company}
                        </h3>
                        <p className="text-sm font-medium text-slate-600">{exp.role}</p>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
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
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-800"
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
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                        >
                          <span>Visit</span>
                          <span className="sr-only"> {exp.company}</span>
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

      {/* Band 6: Visual Connected Life Journey Timeline (2018 – 2026) with Official Crests */}
      <section className="border-b border-slate-200 bg-white text-slate-900">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  Journey &amp; Milestones (2018 – 2026)
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  From Foundation to Systems &amp; Research
                </h2>
              </div>
              <Link
                href="/experience#education"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
              >
                <span>Education &amp; Credentials</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="relative">
            {/* Subtle horizontal progress rail on desktop */}
            <div
              className="pointer-events-none absolute top-9 right-6 left-6 hidden h-0.5 bg-gradient-to-r from-emerald-300 via-blue-400 to-amber-400 lg:block"
              aria-hidden="true"
            />
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {lifeMilestones.map((m, idx) => {
                const style = MILESTONE_STYLES[idx] ?? MILESTONE_STYLES[4];
                return (
                  <li
                    key={m.year}
                    className={`relative ${idx === lifeMilestones.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                  >
                    <Reveal variant="up" delay={idx * 65} className="h-full">
                      <div className="card-interactive group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 hover:border-blue-300 hover:bg-white hover:shadow-md">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${style.yearBadge}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                                aria-hidden="true"
                              />
                              <span>{m.year}</span>
                            </span>
                            <div className="crest-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs">
                              <Image
                                src={m.logo}
                                alt={m.logoAlt}
                                width={36}
                                height={36}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          </div>
                          <h3 className="mt-3.5 text-base font-semibold tracking-tight text-slate-900">
                            {m.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-slate-600">{m.place}</p>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-slate-600">{m.summary}</p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Band 7: Journal Notes + Warm Executive Contact Strip */}
      <section className="bg-[#F8FAFC] text-slate-900">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal variant="up">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  Journal &amp; Technical Writing
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Latest Engineering Notes &amp; Stories
                </h2>
              </div>
              <Link
                href="/blog"
                prefetch={false}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
              >
                <span>Read All Stories</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <LatestPostsStrip />

          {/* Clean High-Contrast Contact Callout */}
          <Reveal variant="scale" delay={60}>
            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-800 bg-[#090B10] p-7 text-white shadow-lg sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Get in Touch</span>
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Research collaborations, systems architecture &amp; conversations
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  Direct line for academic research, technical engineering inquiries, or advisory discussions.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <CopyButton
                  value={personal.email}
                  label="Copy Email"
                  copiedLabel="Copied"
                  variant="dark"
                />
                <Link
                  href="/contact"
                  prefetch={false}
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-blue-500"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
