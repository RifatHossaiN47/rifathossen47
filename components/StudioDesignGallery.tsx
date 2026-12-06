"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import type { DesignWorkItem } from "@/lib/portfolio-data";

export function StudioDesignGallery({ works }: { works: DesignWorkItem[] }) {
  const [selected, setSelected] = useState<DesignWorkItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback light-dismiss for browsers without <dialog closedby="any">
    const handleFallbackClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    const handleClose = () => {
      setSelected(null);
      lastTriggerRef.current?.focus();
    };

    dialog.addEventListener("click", handleFallbackClick);
    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("click", handleFallbackClick);
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  function openArtwork(work: DesignWorkItem, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setSelected(work);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-3">
        {works.map((work) => (
          <div
            key={work.title}
            className="group flex flex-col justify-between bg-white transition-colors hover:bg-[#FAFAFA]"
          >
            <div>
              <button
                type="button"
                onClick={(e) => openArtwork(work, e.currentTarget)}
                aria-label={`Inspect ${work.title} full screen`}
                className="relative block aspect-[800/520] w-full cursor-pointer overflow-hidden border-b border-neutral-200 bg-[#0c0c0c] text-left"
              >
                <Image
                  src={work.image}
                  alt={work.title}
                  width={800}
                  height={520}
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-white/25 bg-black/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white uppercase opacity-90 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>

              <div className="p-5">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                  <span>{work.category}</span>
                  <span>{work.tools}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-black">
                  {work.title}
                </h3>
                <p className="mt-1 text-xs text-neutral-600">{work.clientOrContext}</p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-700">
                  {work.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-neutral-200 px-5 py-3">
              <a
                href={work.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-black uppercase hover:underline underline-offset-4"
              >
                <span>GitHub Source</span>
                <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Native top-layer modal dialog with light-dismiss & Esc support */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="studio-lightbox-title"
        className="m-auto w-[min(92vw,56rem)] border border-white/20 bg-black p-0 text-white shadow-2xl"
      >
        {selected ? (
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
                  {selected.category} &middot; {selected.tools}
                </p>
                <h3 id="studio-lightbox-title" className="mt-0.5 text-lg font-semibold text-white">
                  {selected.title}
                </h3>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close artwork preview"
                  className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center border border-white/25 bg-black text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="border-b border-white/15 bg-[#0a0a0a] p-4 sm:p-6">
              <div className="mx-auto aspect-[800/520] max-h-[65vh] overflow-hidden border border-white/10">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  width={800}
                  height={520}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-neutral-300">{selected.description}</p>
              <a
                href={selected.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 border border-white bg-white px-4 py-2 font-mono text-xs font-semibold tracking-wider text-black uppercase transition-colors hover:bg-neutral-200"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
