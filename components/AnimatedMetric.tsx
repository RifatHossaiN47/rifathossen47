"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

function formatFrameValue(raw: string, progress: number): string {
  const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) return raw;

  const [, prefix, numStr, suffix] = match;
  const target = Number.parseFloat(numStr);
  if (!Number.isFinite(target)) return raw;

  const current = target * progress;
  const dotIndex = numStr.indexOf(".");

  if (dotIndex !== -1) {
    const decimals = numStr.length - dotIndex - 1;
    return `${prefix}${current.toFixed(decimals)}${suffix}`;
  }

  const rounded = Math.round(current);
  const padWidth = numStr.startsWith("0") && numStr.length > 1 ? numStr.length : 0;
  const formatted = padWidth > 0 ? String(rounded).padStart(padWidth, "0") : String(rounded);
  return `${prefix}${formatted}${suffix}`;
}

export function AnimatedMetric({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = value;
      return;
    }

    let rafId = 0;
    let started = false;

    const runCount = () => {
      if (started || !el) return;
      started = true;
      const duration = 680;
      const start = performance.now();

      const step = (now: number) => {
        const elapsed = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        el.textContent = elapsed >= 1 ? value : formatFrameValue(value, eased);
        if (elapsed < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      runCount();
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            runCount();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {value}
    </span>
  );
}
