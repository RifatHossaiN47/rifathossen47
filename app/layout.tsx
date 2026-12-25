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
    default: "Md. Rifat Hossen — Systems Engineer, AI Researcher & Founding Architect",
    template: "%s · Md. Rifat Hossen",
  },
  description:
    "Portfolio of Md. Rifat Hossen — B.Sc. in CSE (CUET, CGPA 3.60/4.00), Founding Architect at REVEKEN, and co-author of 6 peer-reviewed Springer Nature Q2 & IEEE publications in Bengali NLP, Vision & XAI.",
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
    icon: [{ url: "/favicon.svg?v=3", type: "image/svg+xml" }],
    shortcut: [{ url: "/favicon.svg?v=3", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Md. Rifat Hossen",
    title: "Md. Rifat Hossen — Systems Engineer, AI Researcher & Founding Architect",
    description:
      "Production web & IoT systems, peer-reviewed Springer Nature & IEEE research, and REVEKEN engineering architecture.",
    images: [
      {
        url: "/og-image.png?v=4",
        width: 1200,
        height: 630,
        alt: "Md. Rifat Hossen — Systems Engineer & AI Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Rifat Hossen — Systems Engineer, AI Researcher & Founding Architect",
    description:
      "B.Sc. in CSE (CUET), Founding Architect at REVEKEN, and Springer Nature / IEEE AI Researcher.",
    images: ["/og-image.png?v=4"],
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
    jobTitle: "Systems Engineer, AI Researcher & Founding Architect",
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
