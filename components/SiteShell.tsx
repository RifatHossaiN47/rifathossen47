"use client";

import { usePathname } from "next/navigation";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLab = pathname?.startsWith("/lab");

  if (isLab) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <ScrollProgress />
      <main id="main-content" className="min-h-[calc(100vh-4rem)] bg-white text-slate-900">
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
