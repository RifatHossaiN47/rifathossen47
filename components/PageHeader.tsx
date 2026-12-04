import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, actions }: PageHeaderProps) {
  return (
    <section className="hero-grid-bg border-b border-white/15 bg-black text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
              {eyebrow}
            </p>
            <h1
              id="page-heading"
              tabIndex={-1}
              className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl focus:outline-none"
            >
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
              {subtitle}
            </p>
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
