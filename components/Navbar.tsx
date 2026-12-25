"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { PersonalMonogram } from "@/components/BrandMarkPersonal";
import { siteConfig } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090B10]/92 text-white backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <Link
          href="/"
          prefetch={false}
          aria-label="Md. Rifat Hossen Home"
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center gap-2.5 py-1 text-white transition-opacity hover:opacity-90"
        >
          <PersonalMonogram className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-tight sm:text-[15px]">
            Md. Rifat Hossen
          </span>
        </Link>

        {/* Single semantic navigation landmark & single list across desktop and mobile */}
        <div className="flex items-center gap-2.5">
          {/* One-tap Resume download visible on phone & tablet without opening the drawer */}
          <a
            href={siteConfig.personal.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-400/40 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-500 lg:hidden"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
            <span className="sr-only"> (Download Resume PDF)</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="primary-nav-list"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 text-sm font-medium text-white transition-colors hover:border-blue-400/50 hover:bg-white/10 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>

            <ul
              id="primary-nav-list"
              className={cn(
                menuOpen
                  ? "absolute inset-x-0 top-full flex flex-col divide-y divide-white/10 border-t border-b border-white/15 bg-[#090B10] px-5 py-3 shadow-2xl sm:px-8"
                  : "hidden",
                "lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:divide-y-0 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
              )}
            >
              {siteConfig.navItems.map((item) => {
                const isCurrent =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "relative flex items-center justify-between py-3 text-sm transition-colors lg:inline-block lg:py-1",
                        isCurrent
                          ? "font-semibold text-white underline decoration-blue-400 decoration-2 underline-offset-8 lg:no-underline lg:after:absolute lg:after:inset-x-0 lg:after:-bottom-1 lg:after:h-[2px] lg:after:rounded-full lg:after:bg-blue-400"
                          : "font-medium text-slate-300 hover:text-white lg:nav-slide-link"
                      )}
                    >
                      <span>{item.label}</span>
                      {isCurrent ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-blue-400 lg:hidden"
                          aria-hidden="true"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}

              <li className="hidden lg:block lg:pl-2">
                <a
                  href={siteConfig.personal.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-400/40 bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-500"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
