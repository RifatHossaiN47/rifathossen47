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
          "inline-flex min-h-[36px] cursor-pointer items-center gap-2 border px-3.5 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors",
          variant === "dark"
            ? "border-white/25 bg-black text-white hover:border-white hover:bg-neutral-900"
            : "border-neutral-300 bg-white text-black hover:border-black hover:bg-neutral-50",
          className
        )}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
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
