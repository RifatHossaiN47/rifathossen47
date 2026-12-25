"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  srContext?: string;
  variant?: "dark" | "light";
  className?: string;
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  srContext,
  variant = "light",
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
          copied
            ? variant === "dark"
              ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
              : "border-emerald-300 bg-emerald-50 text-emerald-800"
            : variant === "dark"
              ? "border-white/15 bg-white/5 text-slate-200 hover:border-blue-400/50 hover:bg-white/10 hover:text-white"
              : "border-slate-300 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700",
          className
        )}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2.25} aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5 opacity-75" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>{copied ? copiedLabel : label}</span>
        {srContext ? <span className="sr-only">{srContext}</span> : null}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${copiedLabel}${srContext ? ` ${srContext}` : ""}` : ""}
      </span>
    </>
  );
}
