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
        eyebrow="01 // SYSTEMS & ENGINEERING"
        title="Projects & Platforms"
        subtitle="Ten curated production systems and research prototypes spanning local-first EdTech operating systems, edge PDF security, real-time IoT telemetry, and clinical multimodal AI."
        actions={
          <Link
            href="/research"
            prefetch={false}
            className="inline-flex min-h-[40px] items-center gap-2 border border-white/25 px-4 py-2 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <span>View Papers</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ProjectsExplorer />
      </div>
    </>
  );
}
