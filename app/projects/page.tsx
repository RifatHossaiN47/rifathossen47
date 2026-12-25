import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Curated software systems built by Md. Rifat Hossen: Shonkolpo, Biddankur, MyCUETBus, CXR-Sentinel, CUET FoodExpress, and machine learning pipelines.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Systems & Engineering"
        title="Projects & Live Platforms"
        subtitle="Ten curated production systems and research prototypes spanning local-first EdTech operating systems, edge PDF security, real-time IoT telemetry, and clinical multimodal AI."
        actions={
          <Link
            href="/research"
            prefetch={false}
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-blue-400 hover:bg-blue-600"
          >
            <span>View Research Papers</span>
            <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ProjectsExplorer />
      </div>
    </>
  );
}
