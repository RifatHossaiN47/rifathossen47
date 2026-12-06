import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { PersonalMonogram } from "@/components/BrandMarkPersonal";
import { CopyButton } from "@/components/CopyButton";
import { siteConfig } from "@/lib/portfolio-data";

export function Footer() {
  const { personal } = siteConfig;

  return (
    <footer className="border-t border-white/15 bg-black text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <PersonalMonogram className="h-7 w-7" />
              <span className="font-mono text-sm font-semibold tracking-[0.16em] uppercase">
                {personal.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Systems Engineer, AI Researcher, and Founding Architect at{" "}
              <a
                href={personal.social.reveken}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-neutral-300"
              >
                REVEKEN
              </a>
              . B.Sc. in CSE from CUET.
            </p>
            <p className="mt-3 font-mono text-xs tracking-wider text-neutral-500 uppercase">
              {personal.location}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <CopyButton
                value={personal.email}
                label={personal.email}
                copiedLabel="Email Copied"
                variant="dark"
              />
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-400 uppercase">
              Directory
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/lab/login"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-neutral-500 uppercase transition-colors hover:text-white"
                >
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Rifat&apos;s Lab CMS</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: External Profiles */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-400 uppercase">
              Verified Profiles
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {[
                { label: "REVEKEN", href: personal.social.reveken },
                { label: "GitHub", href: personal.social.github },
                { label: "Google Scholar", href: personal.social.scholar },
                { label: "ORCID", href: personal.social.orcid },
                { label: "ResearchGate", href: personal.social.researchgate },
                { label: "LinkedIn", href: personal.social.linkedin },
                { label: "YouTube", href: personal.social.youtube },
                { label: "Resume (PDF)", href: personal.cvUrl },
              ].map((ext) => (
                <li key={ext.label}>
                  <a
                    href={ext.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-neutral-300 transition-colors hover:text-white"
                  >
                    <span>{ext.label}</span>
                    <ArrowUpRight className="arrow-nudge h-3 w-3 text-neutral-500" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 font-mono text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p>Precision Swiss Monochrome &middot; Next.js Static Export</p>
        </div>
      </div>
    </footer>
  );
}
