import type { Metadata } from "next";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Youtube,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct email, academic correspondence, and verified profile directory for Md. Rifat Hossen.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { personal } = siteConfig;

  const directories = [
    { label: "REVEKEN", href: personal.social.reveken, Icon: Globe },
    { label: "GitHub", href: personal.social.github, Icon: Github },
    { label: "LinkedIn", href: personal.social.linkedin, Icon: Linkedin },
    { label: "Google Scholar", href: personal.social.scholar, Icon: GraduationCap },
    { label: "ORCID", href: personal.social.orcid, Icon: BookOpen },
    { label: "ResearchGate", href: personal.social.researchgate, Icon: BookOpen },
    { label: "YouTube Channel", href: personal.social.youtube, Icon: Youtube },
    { label: "Resume (PDF)", href: personal.cvUrl, Icon: FileText },
  ] as const;

  return (
    <>
      <PageHeader
        eyebrow="06 // DIRECT COMMUNICATION"
        title="Contact & Inquiries"
        subtitle="Available for peer-reviewed research collaboration, engineering architecture advisory, and technical writing discussions."
      />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <Reveal variant="left" className="lg:col-span-5">
            <aside className="space-y-6">
              <div className="border border-neutral-200 bg-[#FAFAFA] p-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                  PRIMARY CHANNELS
                </p>

                <div className="mt-5 space-y-5 divide-y divide-neutral-200">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Direct Email</span>
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-black">
                      {personal.email}
                    </p>
                    <div className="mt-2.5">
                      <CopyButton
                        value={personal.email}
                        label="Copy Primary Email"
                        copiedLabel="Email Copied"
                        variant="light"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Academic Email</span>
                    </p>
                    <p className="mt-1 font-mono text-xs text-neutral-800">
                      {personal.academicEmail}
                    </p>
                  </div>

                  <div className="pt-4">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Base Location</span>
                    </p>
                    <p className="mt-1 text-sm text-black">{personal.location}</p>
                  </div>

                  <div className="pt-4">
                    <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                      Open To &amp; Focus
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {[
                        { emoji: "🔬", label: "Research Collaboration" },
                        { emoji: "🏗️", label: "Systems Architecture" },
                        { emoji: "✍️", label: "Technical Writing" },
                        { emoji: "🤝", label: "Advisory & Talks" },
                      ].map((focus) => (
                        <span
                          key={focus.label}
                          className="border border-neutral-300 bg-white px-2.5 py-1 font-mono text-[11px] text-black"
                        >
                          <span aria-hidden="true" className="mr-1">
                            {focus.emoji}
                          </span>
                          {focus.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-neutral-200 bg-white p-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
                  VERIFIED DIRECTORIES
                </p>
                <ul className="mt-4 divide-y divide-neutral-200">
                  {directories.map((item) => {
                    const Icon = item.Icon;
                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-[42px] items-center justify-between py-2 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Icon className="h-3.5 w-3.5 text-neutral-600" aria-hidden="true" />
                            <span>{item.label}</span>
                          </span>
                          <ArrowUpRight className="arrow-nudge h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </Reveal>

          {/* Right: Accessible Form */}
          <Reveal variant="right" delay={80} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </>
  );
}
