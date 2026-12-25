"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 420);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed right-4 bottom-4 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-800 bg-[#090B10]/90 text-xs font-medium text-white shadow-lg backdrop-blur-xs transition-all duration-200 hover:border-blue-500 hover:bg-blue-600 sm:h-auto sm:w-auto sm:px-3.5 sm:py-2",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      )}
    >
      <ArrowUp className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}
