import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Award, BookOpen, FileCheck2, Sparkles } from "lucide-react";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { PageHeader } from "@/components/PageHeader";
import { ResearchExplorer } from "@/components/ResearchExplorer";
import { siteConfig } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Research & Publications",
  description:
    "Peer-reviewed publications by Md. Rifat Hossen across Springer Nature (SN Computer Science Q2), IEEE ECCE, IEEE ICCIT, and IEEE SPICSCON.",
  alternates: { canonical: "/research" },
};

const RESEARCH_HIGHLIGHTS = [
  {
    value: "06",
    label: "Peer-Reviewed Papers",
    detail: "Springer Nature & IEEE",
    Icon: BookOpen,
    iconBox: "border-blue-200 bg-blue-50 text-blue-700",
  },
  {
    value: "01",
    label: "Scopus Q2 Journal",
    detail: "SN Computer Science (2026)",
    Icon: Sparkles,
    iconBox: "border-amber-200 bg-amber-50 text-amber-800",
  },
  {
    value: "02",
    label: "First-Author IEEE",
    detail: "ECCE 2025 & ICCIT 2025",
    Icon: Award,
    iconBox: "border-sky-200 bg-sky-50 text-sky-800",
  },
  {
    value: "01",
    label: "Corresponding Author",
    detail: "IEEE SPICSCON 2025",
    Icon: FileCheck2,
    iconBox: "border-teal-200 bg-teal-50 text-teal-800",
  },
] as const;

export default function ResearchPage() {
  const { social } = siteConfig.personal;

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Publications & Citations"
        subtitle="Six peer-reviewed papers in Springer Nature and IEEE plus one research poster—focused on Bengali language AI, computer vision, and making deep learning models easier to trust."
        actions={
          <div className="flex flex-wrap gap-2.5">
            <a
              href={social.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 shadow-sm transition-colors hover:bg-blue-50"
            >
              <Image
                src="/logos/google-scholar-logo.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="h-4 w-4 object-contain"
              />
              <span>Google Scholar</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </a>
            <a
              href={social.researchgate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-teal-400/60 hover:bg-white/15"
            >
              <Image
                src="/logos/researchgate-logo.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="h-4 w-4 object-contain"
              />
              <span>ResearchGate</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={social.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-lime-400/60 hover:bg-white/15"
            >
              <Image
                src="/logos/orcid-logo.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="h-4 w-4 object-contain"
              />
              <span>ORCID</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* 4-Column Research Impact Summary */}
      <section aria-label="Research output summary" className="border-b border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-8 sm:px-8 lg:grid-cols-4">
          {RESEARCH_HIGHLIGHTS.map((item) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-2xl font-semibold text-slate-900">
                    <AnimatedMetric value={item.value} />
                  </p>
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${item.iconBox}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-900 sm:text-sm">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ResearchExplorer />
      </div>
    </>
  );
}
