import {
  Bus,
  Compass,
  Film,
  MailCheck,
  Monitor,
  ScanSearch,
  Utensils,
} from "lucide-react";

export type ProjectIconKey = "bus" | "food" | "fruit" | "monitor" | "mail" | "film";
export type HobbyIconKey = "chess" | "compass";

/** Crisp architectural Chess Knight emblem for strategy & chess cards */
export function ChessKnightIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 20h14" />
      <path d="M6.5 20l1-4.5c1.5-1.2 2.5-2.6 2.5-4.3 0-.8-.3-1.4-.9-1.7l-1.9.7c-.6.2-1.2-.2-1.3-.8l-.2-1.2c-.1-.5.2-1 .6-1.3l3.1-2L10 3l2.2 1.2c2.8.5 4.8 3 4.8 6.4 0 2.1-.6 4.1-1.5 5.4L17 20" />
      <circle cx="9.8" cy="7.2" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

const ICON_TONES: Record<ProjectIconKey, string> = {
  bus: "border-teal-200 bg-teal-50 text-teal-700",
  food: "border-blue-200 bg-blue-50 text-blue-700",
  fruit: "border-violet-200 bg-violet-50 text-violet-700",
  monitor: "border-blue-200 bg-blue-50 text-blue-700",
  mail: "border-violet-200 bg-violet-50 text-violet-700",
  film: "border-amber-200 bg-amber-50 text-amber-800",
};

export function ProjectIconTile({
  iconKey,
  size = "md",
}: {
  iconKey: ProjectIconKey;
  size?: "sm" | "md";
}) {
  const Icon =
    iconKey === "bus"
      ? Bus
      : iconKey === "food"
        ? Utensils
        : iconKey === "fruit"
          ? ScanSearch
          : iconKey === "monitor"
            ? Monitor
            : iconKey === "mail"
              ? MailCheck
              : Film;

  const sizeClass = size === "sm" ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-lg";
  const iconClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div
      className={`flex shrink-0 items-center justify-center border ${sizeClass} ${ICON_TONES[iconKey]}`}
      aria-hidden="true"
    >
      <Icon className={iconClass} strokeWidth={1.75} />
    </div>
  );
}

export function HobbyIconTile({ iconKey }: { iconKey: HobbyIconKey }) {
  const tone =
    iconKey === "chess"
      ? "border-blue-200 bg-blue-50 text-blue-700"
      : "border-teal-200 bg-teal-50 text-teal-700";

  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${tone}`}
      aria-hidden="true"
    >
      {iconKey === "chess" ? (
        <ChessKnightIcon className="h-6 w-6" />
      ) : (
        <Compass className="h-6 w-6" strokeWidth={1.75} />
      )}
    </div>
  );
}
