import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  FileText,
  Globe,
  GraduationCap,
  ShieldCheck,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import { CertificationsPanel } from "@/components/CertificationsPanel";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import {
  competitiveProgrammingPlatforms,
  educationList,
  experiences,
  leadershipList,
  problemSolvingTopics,
  siteConfig,
  skillCategories,
} from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Experience & Credentials",
  description:
    "Engineering ventures, academic credentials (CUET B.Sc. CSE 3.60/4.00), technical stack, 500+ competitive programming profile, and GitHub-verified PDF credentials of Md. Rifat Hossen.",
  alternates: { canonical: "/experience" },
};

const SKILL_CARDS = [
  { Icon: Terminal, iconBox: "border-blue-200 bg-blue-50 text-blue-700", bar: "bg-blue-600" },
  { Icon: Globe, iconBox: "border-teal-200 bg-teal-50 text-teal-700", bar: "bg-teal-600" },
  { Icon: Database, iconBox: "border-amber-200 bg-amber-50 text-amber-800", bar: "bg-amber-500" },
  { Icon: Cpu, iconBox: "border-violet-200 bg-violet-50 text-violet-700", bar: "bg-violet-600" },
] as const;

const CP_STYLES = [
  { Icon: Trophy, iconBox: "border-blue-200 bg-blue-50 text-blue-700" },
  { Icon: Code2, iconBox: "border-amber-200 bg-amber-50 text-amber-800" },
  { Icon: Award, iconBox: "border-teal-200 bg-teal-50 text-teal-700" },
] as const;

export default function ExperiencePage() {
  const { personal } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Background & Credentials"
        title="Experience & Dossier"
        subtitle="Founding engineering ventures, university education, algorithmic problem-solving metrics, and GitHub-verified PDF credentials."
        actions={
          <a
            href={personal.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        }
      />

      {/* Quick Anchor Bar */}
      <nav aria-label="Dossier sections" className="border-b border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 py-3 sm:px-8">
          <a
            href="#experience"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          >
            <Briefcase className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            <span>Experience</span>
          </a>
          <a
            href="#education"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          >
            <GraduationCap className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            <span>Education</span>
          </a>
          <a
            href="#skills"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          >
            <Code2 className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
            <span>Skills &amp; Algorithms</span>
          </a>
          <a
            href="#credentials"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>Leadership &amp; Certificates</span>
          </a>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-16">
        {/* 1. Ventures & Engineering Experience */}
        <section id="experience" aria-labelledby="exp-heading" className="scroll-mt-24">
          <Reveal variant="up">
            <div className="mb-6 border-b border-slate-200 pb-4">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Ventures &amp; Engineering Roles
              </p>
              <h2 id="exp-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                Work &amp; Founding History
              </h2>
            </div>
          </Reveal>

          <div className="space-y-5">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} variant="left" delay={idx * 65}>
                <article className="card-interactive group rounded-xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-300 hover:shadow-md sm:p-7">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-4 lg:border-r lg:border-slate-100 lg:pr-5">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          exp.type === "Venture"
                            ? "border-blue-200 bg-blue-50 text-blue-700"
                            : exp.type === "Startup"
                              ? "border-teal-200 bg-teal-50 text-teal-800"
                              : "border-slate-200 bg-slate-100 text-slate-700"
                        }`}
                      >
                        {exp.badge}
                      </span>

                      <div className="mt-4 flex items-center gap-3.5">
                        {exp.logo ? (
                          <div className="crest-tile flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2 shadow-2xs">
                            <Image
                              src={exp.logo}
                              alt={exp.logoAlt || exp.company}
                              width={40}
                              height={40}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-slate-900 bg-slate-900 font-mono text-xs font-semibold text-white">
                            W3
                          </div>
                        )}
                        <div>
                          <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                            {exp.company}
                          </h3>
                          <p className="text-sm font-medium text-slate-600">{exp.role}</p>
                        </div>
                      </div>

                      <p className="mt-3 font-mono text-xs text-slate-500">
                        {exp.period} &middot; {exp.location}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {exp.website ? (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-400 hover:bg-blue-100"
                          >
                            <span>Official Site</span>
                            <span className="sr-only"> ({exp.company})</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                        {exp.verifyUrl ? (
                          <a
                            href={exp.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:border-emerald-400 hover:bg-emerald-100"
                          >
                            <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{exp.verifyLabel || "Verify PDF"}</span>
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <div className="lg:col-span-8">
                      <p className="text-sm leading-relaxed text-slate-700">{exp.description}</p>
                      <ul className="mt-4 space-y-2 border-l-2 border-blue-200 pl-4 text-sm text-slate-700">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 2. Education */}
        <section id="education" aria-labelledby="edu-heading" className="scroll-mt-24">
          <div className="mb-6 border-b border-slate-200 pb-4">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Academic Record
            </p>
            <h2 id="edu-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Education
            </h2>
          </div>

          <div className="space-y-4">
            {educationList.map((edu) => (
              <div
                key={edu.index}
                className="card-interactive group grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-300 hover:shadow-md lg:grid-cols-12"
              >
                <div className="flex items-center gap-4 lg:col-span-4 lg:items-start">
                  <div className="crest-tile flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2 shadow-2xs">
                    <Image
                      src={edu.logo}
                      alt={edu.logoAlt}
                      width={52}
                      height={52}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="inline-block rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                      {edu.monogram}
                    </span>
                    <p className="mt-1.5 font-mono text-xs font-semibold text-slate-800">
                      {edu.duration}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{edu.location}</p>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                      {edu.degree}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-xs font-semibold text-amber-900">
                      <GraduationCap className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                      <span>{edu.gradeBadge}</span>
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-800">{edu.institution}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Technical Stack & Competitive Programming */}
        <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24 space-y-8">
          <Reveal variant="up">
            <div className="border-b border-slate-200 pb-4">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Engineering Stack &amp; Algorithms
              </p>
              <h2 id="skills-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                Technical Capabilities &amp; 500+ Problems Solved
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Verified across Codeforces (180+), LeetCode (150+), CodeChef 3-Star (120+), and additional online judges (50+).
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={60}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skillCategories.map((cat, idx) => {
                const style = SKILL_CARDS[idx] ?? SKILL_CARDS[0];
                const Icon = style.Icon;
                return (
                  <div
                    key={cat.title}
                    className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 ${style.bar}`} aria-hidden="true" />
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">{cat.title}</h3>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${style.iconBox}`}
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {cat.skills.map((s) => (
                        <li
                          key={s}
                          className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-slate-800"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {competitiveProgrammingPlatforms.map((plat, idx) => {
              const style = CP_STYLES[idx] ?? CP_STYLES[0];
              const Icon = style.Icon;
              return (
                <Reveal key={plat.name} variant="scale" delay={idx * 70} className="h-full">
                  <a
                    href={plat.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-300 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${style.iconBox}`}
                            aria-hidden="true"
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <div>
                            <h3 className="text-lg font-semibold text-slate-900">{plat.name}</h3>
                            <p className="font-mono text-xs text-slate-500">{plat.username}</p>
                          </div>
                        </span>
                        <ArrowUpRight
                          className="arrow-nudge h-4 w-4 text-slate-400 group-hover:text-blue-600"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-3 inline-block rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
                        {plat.badge}
                      </p>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 font-mono">
                      {plat.stats.map((st) => (
                        <div key={st.label}>
                          <p className="font-sans text-[11px] font-medium text-slate-500">
                            {st.label}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-slate-900">{st.value}</p>
                        </div>
                      ))}
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="up">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
                Core Algorithmic Domains
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {problemSolvingTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-800"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* 4. Leadership & Certifications */}
        <section id="credentials" aria-labelledby="cred-heading" className="scroll-mt-24 space-y-10">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Leadership &amp; Verified Credentials
            </p>
            <h2 id="cred-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Leadership &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {leadershipList.map((item) => (
              <article
                key={item.organization}
                className="card-interactive group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-700">
                      {item.period}
                    </span>
                    {item.logo ? (
                      <div className="crest-tile flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5">
                        <Image
                          src={item.logo}
                          alt={item.logoAlt || item.organization}
                          width={32}
                          height={32}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-3.5 text-lg font-semibold text-slate-900">{item.role}</h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">{item.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-l-2 border-slate-200 pl-3 text-xs text-slate-600">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
                {item.verifyUrl ? (
                  <div className="mt-5 border-t border-slate-100 pt-3">
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-800"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.verifyLabel || "Verify PDF"}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </article>
            ))}
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold tracking-tight text-slate-900">
              Verified Certifications &amp; Conference Presentations (15)
            </h3>
            <CertificationsPanel />
          </div>
        </section>
      </div>
    </>
  );
}
