"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { YouTubeVideoItem } from "@/lib/portfolio-data";

export function VideoShowcaseGrid({ videos }: { videos: YouTubeVideoItem[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {videos.map((video, idx) => {
        const isPlaying = playingId === video.id;
        return (
          <Reveal key={video.id} variant="scale" delay={(idx % 2) * 75} className="h-full">
            <article className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all hover:border-blue-300 hover:shadow-md">
              {/* 16:9 YouTube Thumbnail / Inline Player */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-[#090B10]">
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
                    {/* External dynamic YouTube thumbnail CDN with clean 16:9 HD fallback */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        video.thumbnailUrl ||
                        `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`
                      }
                      alt={video.title}
                      loading="lazy"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (!img.src.endsWith("hqdefault.jpg")) {
                          img.src = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
                        }
                      }}
                      className="h-full w-full object-cover opacity-90 transition-opacity hover:opacity-100 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-4 py-3 text-xs font-medium text-white">
                      <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] backdrop-blur-xs">
                        {video.duration}
                      </span>
                      <span className="font-mono text-[11px] text-slate-200">
                        {video.year} &middot; {video.location}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPlayingId(video.id)}
                      aria-label={`Play film: ${video.title}`}
                      className="absolute inset-0 flex cursor-pointer items-center justify-center bg-slate-950/20 transition-colors hover:bg-slate-950/35 focus-visible:outline-white"
                    >
                      <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-blue-400/50 bg-[#090B10]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xs transition-colors group-hover:border-blue-400 group-hover:bg-blue-600">
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Play Film</span>
                      </span>
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {video.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                  >
                    <span>Open on YouTube</span>
                    <span className="sr-only">: {video.title}</span>
                    <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {isPlaying ? (
                    <button
                      type="button"
                      onClick={() => setPlayingId(null)}
                      className="cursor-pointer text-xs font-medium text-slate-600 hover:text-slate-900"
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
