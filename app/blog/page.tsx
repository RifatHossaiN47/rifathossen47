"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { INITIAL_BLOG_POSTS, blogService, type BlogPost } from "@/lib/blog-service";
import { getBlogCategoryBadgeClass } from "@/lib/ui-tones";
import { cn } from "@/lib/utils";

const PREBUILT_SLUGS = new Set(INITIAL_BLOG_POSTS.map((p) => p.slug));

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(
    INITIAL_BLOG_POSTS.filter((p) => p.published)
  );
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    blogService
      .fetchPostsFromFirestore({ includeDrafts: false })
      .then((all) => {
        if (!active) return;
        setPosts(all.filter((p) => p.published));
        setIsLoading(false);
      })
      .catch(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Derive categories dynamically so custom Lab categories ("Systems & IoT", etc.) always show up
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((p) => p.category.trim()).filter(Boolean))
    );
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <>
      <PageHeader
        eyebrow="Journal & Life Notes"
        title="Journal, Travel & Tech"
        subtitle="Personal reflections, travel stories, life milestones, engineering architecture write-ups, and research notes."
      />

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Semantic Search & Category Filter Bar */}
        <search className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? posts.length
                  : posts.filter((p) => p.category === cat).length;
              const selected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selected}
                  className={cn(
                    "min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    selected
                      ? "border-blue-600 bg-blue-600 text-white shadow-xs"
                      : "border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
                  )}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="blog-search" className="visually-hidden">
              Search articles
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              enterKeyHint="search"
              autoCorrect="off"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </search>

        {/* Articles Grid */}
        {isLoading && filteredPosts.length === 0 ? (
          <p className="py-12 text-sm font-medium text-slate-500">
            Synchronizing articles...
          </p>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              No matching articles found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredPosts.map((post) => {
              const showCover = Boolean(post.image) && !brokenImages[post.id];
              return (
                <article
                  key={post.id}
                  className="card-interactive group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-blue-300 hover:shadow-md"
                >
                    <div>
                      {showCover ? (
                        <div className="aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-950">
                          {/* Supports arbitrary external image URLs saved via Rifat's Lab CMS */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={post.image}
                            alt={post.title}
                            loading="lazy"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [post.id]: true }))
                            }
                            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : null}

                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBlogCategoryBadgeClass(post.category)}`}
                          >
                            {post.category}
                          </span>
                          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3 w-3" aria-hidden="true" />
                              <span>{post.date}</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              <span>{post.readTime}</span>
                            </span>
                          </span>
                        </div>

                        <h2 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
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
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {post.excerpt}
                        </p>

                        {post.tags.length > 0 ? (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {post.tags.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4 sm:px-7">
                      {PREBUILT_SLUGS.has(post.slug) ? (
                        <Link
                          href={`/blog/${post.slug}`}
                          prefetch={false}
                          className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                        >
                          <span>Read Full Article</span>
                          <span className="sr-only">: {post.title}</span>
                          <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={`/blog/${post.slug}`}
                          className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                        >
                          <span>Read Full Article</span>
                          <span className="sr-only">: {post.title}</span>
                          <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
