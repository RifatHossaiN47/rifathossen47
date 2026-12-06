"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { YouTubeVideoItem } from "@/lib/portfolio-data";

export function VideoShowcaseGrid({ videos }: { videos: YouTubeVideoItem[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
      {videos.map((video, idx) => {
        const isPlaying = playingId === video.id;
        return (
          <Reveal
            key={video.id}
            variant="scale"
            delay={(idx % 2) * 80}
            className="flex flex-col justify-between bg-white"
          >
          <article className="group flex h-full flex-col justify-between bg-white">
            {/* 16:9 YouTube Thumbnail / Inline Player */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-200 bg-black">
              {isPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <>
                  {/* External dynamic YouTube thumbnail CDN */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-opacity hover:opacity-100 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 font-mono text-[11px] tracking-wider text-white uppercase">
                    <span>
                      0{idx + 1} {"//"} {video.duration}
                    </span>
                    <span>
                      {video.year} &middot; {video.location}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlayingId(video.id)}
                    aria-label={`Play film: ${video.title}`}
                    className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/20 transition-colors hover:bg-black/35 focus-visible:outline-white"
                  >
                    <span className="inline-flex min-h-[44px] items-center gap-2 border border-white bg-black/90 px-4 py-2 font-mono text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-black">
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Play Film</span>
                    </span>
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-black">
                  {video.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {video.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-4">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                >
                  <span>Open on YouTube</span>
                  <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {isPlaying ? (
                  <button
                    type="button"
                    onClick={() => setPlayingId(null)}
                    className="cursor-pointer font-mono text-[11px] tracking-wider text-neutral-600 uppercase hover:text-black"
                  >
                    Show Thumbnail
                  </button>
                ) : null}
              </div>
            </div>
          </article>
          </Reveal>
        );
      })}
    </div>
  );
}
