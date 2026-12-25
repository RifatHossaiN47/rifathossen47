import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Bengali } from "next/font/google";
import { Toaster } from "sonner";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/lib/portfolio-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const BASE_URL = "https://rifathossen47.web.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090B10",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Md. Rifat Hossen — Software Engineer, AI Researcher & Founder",
    template: "%s · Md. Rifat Hossen",
  },
  description:
    "Personal portfolio of Md. Rifat Hossen — Software engineer, founder of REVEKEN, and co-author of 6 Springer Nature & IEEE papers in Bengali NLP, computer vision, and explainable AI.",
  keywords: [
    "Md. Rifat Hossen",
    "Rifat Hossen CUET",
    "REVEKEN",
    "Systems Engineer Bangladesh",
    "AI Researcher CUET",
    "Springer Nature SN Computer Science",
    "IEEE ICCIT",
    "IEEE ECCE",
    "Shonkolpo",
    "Biddankur",
    "MyCUETBus",
    "CXR-Sentinel",
  ],
  authors: [{ name: siteConfig.personal.name, url: BASE_URL }],
  creator: siteConfig.personal.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg?v=4", type: "image/svg+xml" }],
    shortcut: [{ url: "/favicon.svg?v=4", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Md. Rifat Hossen",
    title: "Md. Rifat Hossen — Software Engineer, AI Researcher & Founder",
    description:
      "Live web & mobile apps, peer-reviewed Springer Nature & IEEE research, travel films, and personal notes.",
    images: [
      {
        url: "/og-image.png?v=5",
        width: 1200,
        height: 630,
        alt: "Md. Rifat Hossen — Software Engineer & AI Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Rifat Hossen — Software Engineer, AI Researcher & Founder",
    description:
      "Software engineer, founder of REVEKEN, and Springer Nature / IEEE AI researcher based in Dhaka.",
    images: ["/og-image.png?v=5"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.personal.name,
    url: BASE_URL,
    image: `${BASE_URL}/rifat.jpg`,
    jobTitle: "Software Engineer, AI Researcher & Founder",
    worksFor: {
      "@type": "Organization",
      name: "REVEKEN",
      url: "https://reveken.web.app",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Chittagong University of Engineering & Technology (CUET)",
    },
    sameAs: [
      siteConfig.personal.social.github,
      siteConfig.personal.social.linkedin,
      siteConfig.personal.social.scholar,
      siteConfig.personal.social.researchgate,
      siteConfig.personal.social.orcid,
      siteConfig.personal.social.reveken,
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSansBengali.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <SiteShell>{children}</SiteShell>

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#090B10",
              color: "#ffffff",
              border: "1px solid rgba(96, 165, 250, 0.35)",
              borderRadius: "0.625rem",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "13px",
            },
          }}
        />
      </body>
    </html>
  );
}
