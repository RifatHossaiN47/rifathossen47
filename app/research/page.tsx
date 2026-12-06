import type { Metadata } from "next";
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
  { value: "06", label: "Peer-Reviewed Papers", detail: "Springer Nature & IEEE", Icon: BookOpen },
  { value: "01", label: "Scopus Q2 Journal", detail: "SN Computer Science (2026)", Icon: Sparkles },
  { value: "02", label: "First-Author IEEE", detail: "ECCE 2025 & ICCIT 2025", Icon: Award },
  { value: "01", label: "Corresponding Author", detail: "IEEE SPICSCON 2025", Icon: FileCheck2 },
] as const;

export default function ResearchPage() {
  const { social } = siteConfig.personal;

  return (
    <>
      <PageHeader
        eyebrow="02 // PEER-REVIEWED RESEARCH"
        title="Publications & Citations"
        subtitle="Six peer-reviewed papers in Springer Nature and IEEE alongside foundational work in low-resource Bengali NLP, explainable computer vision (Grad-CAM / SHAP), and multimodal deep learning."
        actions={
          <div className="flex flex-wrap gap-2.5">
            <a
              href={social.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-white bg-white px-4 py-2 font-mono text-xs font-semibold tracking-wider text-black uppercase transition-colors hover:bg-neutral-200"
            >
              <span>Google Scholar</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={social.researchgate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/25 px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:border-white"
            >
              <span>ResearchGate</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={social.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/25 px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:border-white"
            >
              <span>ORCID</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* 4-Column Research Impact Telemetry Strip */}
      <section aria-label="Research output summary" className="border-b border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-neutral-200 border-x border-neutral-200 lg:grid-cols-4 lg:divide-y-0">
          {RESEARCH_HIGHLIGHTS.map((item) => {
            const Icon = item.Icon;
            return (
              <div key={item.label} className="p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-2xl font-semibold text-black">
                    <AnimatedMetric value={item.value} />
                  </p>
                  <Icon className="h-4 w-4 text-neutral-500" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="mt-1 font-mono text-[11px] tracking-wider text-black uppercase">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-neutral-600">{item.detail}</p>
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
