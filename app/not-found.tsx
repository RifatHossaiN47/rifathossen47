import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-20 text-black sm:px-8">
      <div className="w-full max-w-lg border border-black p-8 sm:p-10">
        <p className="font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
          HTTP 404 // ROUTE NOT FOUND
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Page Unavailable
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          The requested path does not exist or has been relocated within this portfolio.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[42px] items-center gap-2 border border-black bg-black px-5 py-2.5 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            prefetch={false}
            className="inline-flex min-h-[42px] items-center border border-neutral-300 px-5 py-2.5 font-mono text-xs tracking-wider text-black uppercase transition-colors hover:border-black"
          >
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
