import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Cpu,
  FileText,
  FlaskConical,
  Github,
  GraduationCap,
  Handshake,
  Linkedin,
  Mail,
  MapPin,
  PenTool,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct email, academic correspondence, and verified profile directory for Md. Rifat Hossen.",
  alternates: { canonical: "/contact" },
};

const FOCUS_AREAS = [
  {
    label: "Research Collaboration",
    Icon: FlaskConical,
    tone: "border-violet-200 bg-violet-50 text-violet-800",
  },
  {
    label: "Systems Architecture",
    Icon: Cpu,
    tone: "border-blue-200 bg-blue-50 text-blue-800",
  },
  {
    label: "Technical Writing",
    Icon: PenTool,
    tone: "border-teal-200 bg-teal-50 text-teal-800",
  },
  {
    label: "Advisory & Talks",
    Icon: Handshake,
    tone: "border-amber-200 bg-amber-50 text-amber-900",
  },
] as const;

export default function ContactPage() {
  const { personal } = siteConfig;

  const directories = [
    { label: "REVEKEN", href: personal.social.reveken, logo: "/logos/reveken-crest-black.svg" },
    { label: "GitHub", href: personal.social.github, Icon: Github },
    { label: "LinkedIn", href: personal.social.linkedin, Icon: Linkedin },
    { label: "Google Scholar", href: personal.social.scholar, logo: "/logos/google-scholar-logo.svg" },
    { label: "ORCID", href: personal.social.orcid, logo: "/logos/orcid-logo.svg" },
    { label: "ResearchGate", href: personal.social.researchgate, logo: "/logos/researchgate-logo.svg" },
    { label: "YouTube Channel", href: personal.social.youtube, logo: "/logos/youtube-logo.svg" },
    { label: "Resume (PDF)", href: personal.cvUrl, Icon: FileText },
  ] as const;

  return (
    <>
      <PageHeader
        eyebrow="Say Hello"
        title="Contact Me"
        subtitle="Feel free to reach out about software projects, AI research, speaking, or just to connect."
      />

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5">
            <aside className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs">
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  Direct Contact
                </p>

                <div className="mt-5 space-y-5 divide-y divide-slate-200">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <Mail className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>Direct Email</span>
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                      {personal.email}
                    </p>
                    <div className="mt-3">
                      <CopyButton
                        value={personal.email}
                        label="Copy Primary Email"
                        copiedLabel="Email Copied"
                        variant="light"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <GraduationCap className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                      <span>Academic Email</span>
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-800">
                      {personal.academicEmail}
                    </p>
                    <div className="mt-2.5">
                      <CopyButton
                        value={personal.academicEmail}
                        label="Copy Academic Email"
                        copiedLabel="Academic Email Copied"
                        variant="light"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                      <span>Base Location</span>
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900">{personal.location}</p>
                  </div>

                  <div className="pt-4">
                    <p className="text-xs font-medium text-slate-600">Open To &amp; Focus</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {FOCUS_AREAS.map(({ label, Icon, tone }) => (
                        <span
                          key={label}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${tone}`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <p className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
                  Find Me Online
                </p>
                <ul className="mt-4 divide-y divide-slate-100">
                  {directories.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-[44px] items-center justify-between py-2 text-sm font-medium text-slate-800 transition-colors hover:text-blue-700"
                      >
                        <span className="inline-flex items-center gap-3">
                          {"logo" in item ? (
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-200/80 bg-white p-0.5">
                              <Image
                                src={item.logo}
                                alt=""
                                width={18}
                                height={18}
                                aria-hidden="true"
                                className="h-4 w-4 object-contain"
                              />
                            </span>
                          ) : (
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50">
                              <item.Icon
                                className="h-3.5 w-3.5 text-slate-600 transition-colors group-hover:text-blue-600"
                                aria-hidden="true"
                              />
                            </span>
                          )}
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight
                          className="arrow-nudge h-4 w-4 text-slate-400 group-hover:text-blue-600"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Right: Accessible Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
