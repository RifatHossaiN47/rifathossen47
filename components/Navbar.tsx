"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 border-b border-white/15 bg-black/95 text-white backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <Link
          href="/"
          prefetch={false}
          aria-label="Md. Rifat Hossen Home"
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center gap-3 py-1 text-white transition-opacity hover:opacity-80"
        >
          <PersonalMonogram className="h-7 w-7" />
          <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase sm:text-sm">
            Md. Rifat Hossen
          </span>
        </Link>

        {/* Single semantic navigation landmark & single list across desktop and mobile */}
        <nav aria-label="Primary" className="flex items-center">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="primary-nav-list"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 border border-white/20 px-3 font-mono text-xs tracking-widest text-white uppercase transition-colors hover:border-white lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>

          <ul
            id="primary-nav-list"
            className={cn(
              menuOpen
                ? "absolute inset-x-0 top-full flex flex-col divide-y divide-white/10 border-t border-b border-white/15 bg-black px-5 py-3 sm:px-8"
                : "hidden",
              "lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:divide-y-0 lg:border-0 lg:bg-transparent lg:p-0"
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
                      "relative flex items-center justify-between py-3.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors lg:inline-block lg:py-1",
                      isCurrent
                        ? "font-semibold text-white underline underline-offset-8 lg:no-underline lg:after:absolute lg:after:inset-x-0 lg:after:-bottom-1 lg:after:h-[2px] lg:after:bg-white"
                        : "text-neutral-300 hover:text-white lg:nav-slide-link"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="text-neutral-600 lg:hidden" aria-hidden="true">
                      /
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
