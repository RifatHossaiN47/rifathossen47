import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#F8FAFC] px-6 py-20 text-slate-900 sm:px-8">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
          404 &middot; Route Not Found
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Page Unavailable
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The requested path does not exist or has been relocated within this portfolio.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            prefetch={false}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700"
          >
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
