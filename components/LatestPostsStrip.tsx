"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { INITIAL_BLOG_POSTS, blogService, type BlogPost } from "@/lib/blog-service";
import { getBlogCategoryBadgeClass } from "@/lib/ui-tones";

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
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {posts.map((post, idx) => (
        <Reveal key={post.id} variant="up" delay={(idx % 2) * 75} className="h-full">
          <article className="card-interactive group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-blue-300 hover:shadow-md">
            <div>
              {post.image ? (
                <div className="aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-950">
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

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBlogCategoryBadgeClass(post.category)}`}
                  >
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    <span>{post.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </span>
                </div>
                <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                  {PREBUILT_SLUGS.has(post.slug) ? (
                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={false}
                      className="transition-colors hover:text-blue-700"
                    >
                      {post.title}
                    </Link>
                  ) : (
                    <a
                      href={`/blog/${post.slug}`}
                      className="transition-colors hover:text-blue-700"
                    >
                      {post.title}
                    </a>
                  )}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </div>
            <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">
              {PREBUILT_SLUGS.has(post.slug) ? (
                <Link
                  href={`/blog/${post.slug}`}
                  prefetch={false}
                  className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                >
                  <span>Read Article</span>
                  <span className="sr-only">: {post.title}</span>
                  <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={`/blog/${post.slug}`}
                  className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                >
                  <span>Read Article</span>
                  <span className="sr-only">: {post.title}</span>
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
