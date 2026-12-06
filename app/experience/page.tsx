import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  FileText,
  Globe,
  GraduationCap,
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
    "Engineering ventures, academic credentials (CUET B.Sc. CSE 3.60/4.00), technical stack, 500+ competitive programming profile, and GitHub-verified certifications of Md. Rifat Hossen.",
  alternates: { canonical: "/experience" },
};

const SKILL_ICONS = [Terminal, Globe, Database, Cpu] as const;
const CP_ICONS = [Trophy, Code2, Award] as const;

export default function ExperiencePage() {
  const { personal } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="03 // BACKGROUND & CREDENTIALS"
        title="Experience & Dossier"
        subtitle="Founding engineering ventures, university education, algorithmic problem-solving metrics, and GitHub-verified PDF credentials."
        actions={
          <a
            href={personal.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 border border-white bg-white px-4 py-2 font-mono text-xs font-semibold tracking-wider text-black uppercase transition-colors hover:bg-neutral-200"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        }
      />

      {/* Quick Anchor Bar */}
      <nav aria-label="Dossier sections" className="border-b border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-6 px-5 py-3 font-mono text-xs tracking-wider uppercase sm:px-8">
          <a href="#experience" className="text-neutral-600 hover:text-black">
            <span aria-hidden="true" className="mr-1.5">💼</span>01. Experience
          </a>
          <a href="#education" className="text-neutral-600 hover:text-black">
            <span aria-hidden="true" className="mr-1.5">🎓</span>02. Education
          </a>
          <a href="#skills" className="text-neutral-600 hover:text-black">
            <span aria-hidden="true" className="mr-1.5">⚡</span>03. Skills &amp; Algorithms
          </a>
          <a href="#credentials" className="text-neutral-600 hover:text-black">
            <span aria-hidden="true" className="mr-1.5">🏅</span>04. Leadership &amp; Certificates
          </a>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-16">
        {/* 1. Ventures & Engineering Experience */}
        <section id="experience" aria-labelledby="exp-heading">
          <Reveal variant="up">
            <div className="mb-6 border-b border-neutral-200 pb-4">
              <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                01 // VENTURES &amp; ENGINEERING ROLES
              </p>
              <h2 id="exp-heading" className="mt-1 text-2xl font-semibold tracking-tight">
                Work &amp; Founding History
              </h2>
            </div>
          </Reveal>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} variant="left" delay={idx * 70}>
                <article className="py-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="border border-black bg-black px-2 py-0.5 font-mono text-[11px] tracking-wider text-white uppercase">
                      {exp.index} &middot; {exp.badge}
                    </span>

                    <div className="mt-4 flex items-center gap-3.5">
                      {exp.logo ? (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-neutral-200 bg-[#FAFAFA] p-1.5">
                          <Image
                            src={exp.logo}
                            alt={exp.logoAlt || exp.company}
                            width={40}
                            height={40}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-black bg-black font-mono text-xs font-semibold text-white">
                          W3
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-black">
                          {exp.company}
                        </h3>
                        <p className="font-mono text-xs text-neutral-700">{exp.role}</p>
                      </div>
                    </div>

                    <p className="mt-3 font-mono text-xs text-neutral-500">
                      {exp.period} &middot; {exp.location}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-3">
                      {exp.website ? (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs tracking-wider text-black uppercase underline underline-offset-4 hover:text-neutral-600"
                        >
                          <span>Official Link</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {exp.verifyUrl ? (
                        <a
                          href={exp.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-black px-2.5 py-1 font-mono text-[11px] tracking-wider text-black uppercase transition-colors hover:bg-black hover:text-white"
                        >
                          <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{exp.verifyLabel || "Verify PDF"}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-sm leading-relaxed text-neutral-700">{exp.description}</p>
                    <ul className="mt-4 space-y-2 border-l border-neutral-300 pl-4 text-sm text-neutral-800">
                      {exp.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-neutral-200 bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] text-neutral-800"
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
        <Reveal variant="up">
          <section id="education" aria-labelledby="edu-heading">
          <div className="mb-6 border-b border-neutral-200 pb-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              02 // ACADEMIC RECORD
            </p>
            <h2 id="edu-heading" className="mt-1 text-2xl font-semibold tracking-tight">
              Education
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
            {educationList.map((edu) => (
              <div key={edu.index} className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12">
                <div className="flex items-start gap-3.5 lg:col-span-4">
                  <div className="flex h-11 w-14 shrink-0 items-center justify-center border border-black bg-black font-mono text-xs font-semibold tracking-wider text-white">
                    {edu.monogram}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-neutral-500">
                      {edu.index} {"//"}
                    </span>
                    <p className="mt-0.5 font-mono text-xs text-neutral-600">{edu.duration}</p>
                    <p className="mt-0.5 font-mono text-xs text-neutral-500">{edu.location}</p>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-black">
                      {edu.degree}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 border border-black bg-black px-2.5 py-0.5 font-mono text-[11px] text-white uppercase">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{edu.gradeBadge}</span>
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-neutral-800">{edu.institution}</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
          </section>
        </Reveal>

        {/* 3. Technical Stack & Competitive Programming */}
        <section id="skills" aria-labelledby="skills-heading" className="space-y-10">
          <Reveal variant="up">
            <div className="border-b border-neutral-200 pb-4">
              <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                03 // ENGINEERING STACK &amp; ALGORITHMS
              </p>
              <h2 id="skills-heading" className="mt-1 text-2xl font-semibold tracking-tight">
                Technical Capabilities &amp; 500+ Problems Solved
              </h2>
              <p className="mt-1.5 font-mono text-xs text-neutral-600">
                Verified across Codeforces (180+), LeetCode (150+), CodeChef 3-Star (120+), and additional online judges (50+).
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={60}>
            <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
              {skillCategories.map((cat, idx) => {
                const Icon = SKILL_ICONS[idx] ?? Terminal;
                return (
                  <div key={cat.title} className="bg-white p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-black uppercase">
                        {cat.title}
                      </h3>
                      <Icon className="h-4 w-4 text-neutral-500" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                      {cat.skills.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
            {competitiveProgrammingPlatforms.map((plat, idx) => {
              const Icon = CP_ICONS[idx] ?? Code2;
              return (
                <Reveal key={plat.name} variant="scale" delay={idx * 70} className="bg-white">
                  <a
                    href={plat.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between bg-white p-6 transition-colors hover:bg-[#FAFAFA]"
                  >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4 text-black" strokeWidth={1.75} aria-hidden="true" />
                        <h3 className="text-lg font-semibold text-black">{plat.name}</h3>
                      </span>
                      <ArrowUpRight className="arrow-nudge h-4 w-4 text-neutral-500" aria-hidden="true" />
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-neutral-600">{plat.username}</p>
                    <p className="mt-2 inline-block border border-neutral-300 px-2 py-0.5 font-mono text-[11px] uppercase text-black">
                      {plat.badge}
                    </p>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-neutral-200 pt-4 font-mono">
                    {plat.stats.map((st) => (
                      <div key={st.label}>
                        <p className="text-[10px] tracking-wider text-neutral-500 uppercase">
                          {st.label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-black">{st.value}</p>
                      </div>
                    ))}
                  </div>
                    </a>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="up">
            <div className="border border-neutral-200 bg-[#FAFAFA] p-5">
              <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                Core Algorithmic Domains
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {problemSolvingTopics.map((topic) => (
                  <span
                    key={topic}
                    className="border border-neutral-300 bg-white px-3 py-1 font-mono text-xs text-black"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* 4. Leadership & Certifications */}
        <Reveal variant="up">
          <section id="credentials" aria-labelledby="cred-heading" className="space-y-10">
          <div className="border-b border-neutral-200 pb-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              04 // LEADERSHIP &amp; VERIFIED CREDENTIALS
            </p>
            <h2 id="cred-heading" className="mt-1 text-2xl font-semibold tracking-tight">
              Leadership &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
            {leadershipList.map((item) => (
              <article key={item.organization} className="flex flex-col justify-between bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="border border-neutral-300 px-2 py-0.5 font-mono text-[10px] tracking-wider text-neutral-700 uppercase">
                      {item.period}
                    </span>
                    <Users className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-black">{item.role}</h3>
                  <p className="mt-0.5 font-mono text-xs text-neutral-600">{item.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {item.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-l border-neutral-300 pl-3 text-xs text-neutral-600">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
                {item.verifyUrl ? (
                  <div className="mt-5 border-t border-neutral-200 pt-3">
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-black uppercase underline underline-offset-4 hover:text-neutral-600"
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
            <h3 className="mb-4 text-lg font-semibold tracking-tight text-black">
              Verified Certifications &amp; Conference Presentations (15)
            </h3>
            <CertificationsPanel />
          </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
