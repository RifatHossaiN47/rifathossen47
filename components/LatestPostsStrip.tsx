"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  INITIAL_BLOG_POSTS,
  blogService,
  getCategoryBadgeEmoji,
  type BlogPost,
} from "@/lib/blog-service";

const PREBUILT_SLUGS = new Set(INITIAL_BLOG_POSTS.map((p) => p.slug));

export function LatestPostsStrip() {
  const [posts, setPosts] = useState<BlogPost[]>(
    INITIAL_BLOG_POSTS.filter((p) => p.published).slice(0, 2)
  );

  useEffect(() => {
    let active = true;
    blogService
      .fetchPostsFromFirestore({ includeDrafts: false })
      .then((all) => {
        if (!active || all.length === 0) return;
        setPosts(all.filter((p) => p.published).slice(0, 2));
      })
      .catch(() => {
        // Initial local posts remain visible
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
      {posts.map((post, idx) => (
        <Reveal
          key={post.id}
          variant="up"
          delay={(idx % 2) * 75}
          className="flex flex-col justify-between bg-white"
        >
        <article
          className="group flex h-full flex-col justify-between bg-white transition-colors hover:bg-[#FAFAFA]"
        >
          <div>
            {post.image ? (
              <div className="aspect-video w-full overflow-hidden border-b border-neutral-200 bg-neutral-950">
                {/* Supports both local assets and author-provided external blog URLs */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                />
              </div>
            ) : null}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                <span className="border border-neutral-300 px-2 py-0.5 text-black">
                  <span aria-hidden="true" className="mr-1">
                    {getCategoryBadgeEmoji(post.category)}
                  </span>
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  <span>{post.date}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>{post.readTime}</span>
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-black sm:text-xl">
                {PREBUILT_SLUGS.has(post.slug) ? (
                  <Link
                    href={`/blog/${post.slug}`}
                    prefetch={false}
                    className="hover:underline underline-offset-4"
                  >
                    {post.title}
                  </Link>
                ) : (
                  <a href={`/blog/${post.slug}`} className="hover:underline underline-offset-4">
                    {post.title}
                  </a>
                )}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                {post.excerpt}
              </p>
            </div>
          </div>
          <div className="px-6 pb-6 sm:px-8 sm:pb-8">
            {PREBUILT_SLUGS.has(post.slug) ? (
              <Link
                href={`/blog/${post.slug}`}
                prefetch={false}
                className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
              >
                <span>Read Article</span>
                <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={`/blog/${post.slug}`}
                className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
              >
                <span>Read Article</span>
                <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
        </Reveal>
      ))}
    </div>
  );
}
