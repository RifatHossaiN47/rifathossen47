"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

export function TiltFrame({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLDivElement>(null);

  const glareColor =
    tone === "dark" ? "rgba(96, 165, 250, 0.14)" : "rgba(37, 99, 235, 0.055)";

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const rotateY = (px - 0.5) * 6;
    const rotateX = (0.5 - py) * 6;
    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.dataset.hovering = "true";
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    el.dataset.hovering = "false";
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-hovering="false"
      style={{ "--glare-color": glareColor } as React.CSSProperties}
      className={cn(
        "tilt-spotlight motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out will-change-transform",
        className
      )}
    >
      {children}
      <div className="tilt-glare" aria-hidden="true" />
    </div>
  );
}
