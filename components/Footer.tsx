import Link from "next/link";
import { ArrowUpRight, Lock, MapPin } from "lucide-react";
import { PersonalMonogram } from "@/components/BrandMarkPersonal";
import { CopyButton } from "@/components/CopyButton";
import { siteConfig } from "@/lib/portfolio-data";

export function Footer() {
  const { personal } = siteConfig;

  return (
    <footer className="border-t border-white/10 bg-[#090B10] text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <PersonalMonogram className="h-8 w-8" />
              <span className="text-base font-semibold tracking-tight text-white">
                {personal.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Software engineer, AI researcher, and founder of{" "}
              <a
                href={personal.social.reveken}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-400 underline decoration-blue-400/40 underline-offset-4 transition-colors hover:text-blue-300"
              >
                REVEKEN
              </a>
              . Building useful apps, writing code, and sharing stories from Dhaka.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{personal.location}</span>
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
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Pages
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="text-slate-300 transition-colors hover:text-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/lab/login"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
                >
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Author Lab</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: External Profiles */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Elsewhere Online
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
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
                    className="group inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-blue-400"
                  >
                    <span>{ext.label}</span>
                    <ArrowUpRight
                      className="arrow-nudge h-3 w-3 text-slate-500 group-hover:text-blue-400"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          <p>Built &amp; maintained in Dhaka, Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
