import type { ProjectCategory, PublicationDomain } from "@/lib/portfolio-data";

export function getProjectCategoryBadgeClass(category: ProjectCategory): string {
  switch (category) {
    case "Full-Stack":
      return "border-blue-200 bg-blue-50 text-blue-700";
    case "AI & ML":
      return "border-violet-200 bg-violet-50 text-violet-700";
    case "Mobile & IoT":
      return "border-teal-200 bg-teal-50 text-teal-800";
  }
}

export function isLiveStatus(status: string): boolean {
  return status.toUpperCase().includes("LIVE");
}

export function getProjectStatusBadgeClass(status: string): string {
  const upper = status.toUpperCase();
  if (upper.includes("LIVE")) {
    return "border-emerald-200 bg-emerald-50 text-emerald-800";
  }
  if (upper.includes("PUBLISHED") || upper.includes("IEEE")) {
    return "border-sky-200 bg-sky-50 text-sky-800";
  }
  if (upper.includes("CLIENT")) {
    return "border-blue-200 bg-blue-50 text-blue-700";
  }
  return "border-slate-200 bg-slate-100 text-slate-700";
}

export function getPublisherBadgeClass(
  publisher: "Springer Nature" | "IEEE" | "ResearchGate",
  surface: "light" | "dark" = "light"
): string {
  if (surface === "dark") {
    if (publisher === "Springer Nature") {
      return "border-amber-400/35 bg-amber-500/15 text-amber-200";
    }
    if (publisher === "IEEE") {
      return "border-sky-400/35 bg-sky-500/15 text-sky-200";
    }
    return "border-teal-400/35 bg-teal-500/15 text-teal-200";
  }

  if (publisher === "Springer Nature") {
    return "border-amber-200 bg-amber-50 text-amber-900";
  }
  if (publisher === "IEEE") {
    return "border-sky-200 bg-sky-50 text-sky-800";
  }
  return "border-teal-200 bg-teal-50 text-teal-800";
}

export function getPaperCodeBadgeClass(
  code: string,
  surface: "light" | "dark" = "light"
): string {
  const isJournal = code.startsWith("J");
  if (surface === "dark") {
    return isJournal
      ? "border-amber-400/45 bg-amber-400 text-slate-950"
      : "border-blue-400/40 bg-blue-500/20 text-blue-200";
  }
  return isJournal
    ? "border-amber-300 bg-amber-500 text-slate-950"
    : "border-slate-900 bg-slate-900 text-white";
}

export function getPublicationDomainBadgeClass(domain: PublicationDomain): string {
  switch (domain) {
    case "NLP":
      return "border-violet-200 bg-violet-50 text-violet-700";
    case "Vision & XAI":
      return "border-blue-200 bg-blue-50 text-blue-700";
    case "Multimodal":
      return "border-teal-200 bg-teal-50 text-teal-800";
    case "Poster":
      return "border-slate-200 bg-slate-100 text-slate-700";
  }
}

export function getBlogCategoryBadgeClass(category: string, surface: "light" | "dark" = "light"): string {
  const c = category.toLowerCase();
  if (surface === "dark") {
    if (c.includes("research") || c.includes("machine") || c.includes("ai") || c.includes("nlp")) {
      return "border-violet-400/35 bg-violet-500/15 text-violet-200";
    }
    if (c.includes("travel") || c.includes("adventure")) {
      return "border-teal-400/35 bg-teal-500/15 text-teal-200";
    }
    if (c.includes("achieve") || c.includes("milestone")) {
      return "border-amber-400/35 bg-amber-500/15 text-amber-200";
    }
    return "border-blue-400/35 bg-blue-500/15 text-blue-200";
  }

  if (c.includes("research") || c.includes("machine") || c.includes("ai") || c.includes("nlp")) {
    return "border-violet-200 bg-violet-50 text-violet-700";
  }
  if (c.includes("travel") || c.includes("adventure")) {
    return "border-teal-200 bg-teal-50 text-teal-800";
  }
  if (c.includes("achieve") || c.includes("milestone")) {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }
  if (c.includes("life") || c.includes("reflect")) {
    return "border-emerald-200 bg-emerald-50 text-emerald-800";
  }
  return "border-blue-200 bg-blue-50 text-blue-700";
}
