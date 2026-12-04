import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ResearchExplorer } from "@/components/ResearchExplorer";
import { siteConfig } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Research & Publications",
  description:
    "Peer-reviewed publications by Md. Rifat Hossen across Springer Nature (SN Computer Science Q2), IEEE ECCE, IEEE ICCIT, and IEEE SPICSCON.",
  alternates: { canonical: "/research" },
};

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

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ResearchExplorer />
      </div>
    </>
  );
}
