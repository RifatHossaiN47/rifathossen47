"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "up" | "left" | "right" | "scale" | "clip";

export function Reveal({
  children,
  className,
  variant = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealNow = (immediate = false) => {
      if (immediate) {
        el.style.setProperty("--reveal-delay", "0ms");
      }
      el.dataset.revealed = "true";
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.getBoundingClientRect().top < window.innerHeight * 1.15
    ) {
      revealNow(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealNow(false);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "240px 0px 80px 0px" }
    );

    // Fallback ensures fast programmatic or wheel jumps never leave passed elements hidden
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.1) {
        revealNow(false);
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      data-revealed="false"
      style={delay > 0 ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
      className={cn("reveal-item", className)}
    >
      {children}
    </div>
  );
}
