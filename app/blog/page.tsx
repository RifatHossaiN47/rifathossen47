"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import {
  INITIAL_BLOG_POSTS,
  blogService,
  getCategoryBadgeEmoji,
  type BlogPost,
} from "@/lib/blog-service";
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
        eyebrow="04 // JOURNAL & LIFE NOTES"
        title="Journal, Travel & Tech"
        subtitle="Personal reflections, travel stories, life milestones, engineering architecture write-ups, and research notes."
      />

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Filter & Search Bar */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 lg:flex-row lg:items-center">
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
                    "min-h-[38px] cursor-pointer border px-3.5 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors",
                    selected
                      ? "border-black bg-black text-white"
                      : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black"
                  )}
                >
                  {cat === "All" ? (
                    <span aria-hidden="true" className="mr-1.5">
                      ✨
                    </span>
                  ) : (
                    <span aria-hidden="true" className="mr-1.5">
                      {getCategoryBadgeEmoji(cat)}
                    </span>
                  )}
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="blog-search" className="visually-hidden">
              Search technical articles
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="min-h-[42px] w-full border border-neutral-300 bg-white pr-3.5 pl-10 font-mono text-xs text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {isLoading && filteredPosts.length === 0 ? (
          <p className="py-12 font-mono text-xs text-neutral-500 uppercase">
            Synchronizing articles...
          </p>
        ) : filteredPosts.length === 0 ? (
          <div className="border border-neutral-200 bg-[#FAFAFA] p-10 text-center">
            <p className="font-mono text-xs tracking-wider text-neutral-600 uppercase">
              No matching articles found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 inline-flex min-h-[38px] cursor-pointer items-center border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase hover:bg-neutral-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
            {filteredPosts.map((post, idx) => {
              const showCover = Boolean(post.image) && !brokenImages[post.id];
              return (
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
                    {showCover ? (
                      <div className="aspect-video w-full overflow-hidden border-b border-neutral-200 bg-neutral-950">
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

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wider uppercase">
                        <span className="border border-black bg-black px-2 py-0.5 text-white">
                          <span aria-hidden="true" className="mr-1">
                            {getCategoryBadgeEmoji(post.category)}
                          </span>
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-2 text-neutral-500">
                          <span>0{idx + 1}</span>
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

                      <h2 className="mt-4 text-xl font-semibold tracking-tight text-black sm:text-2xl">
                        {PREBUILT_SLUGS.has(post.slug) ? (
                          <Link
                            href={`/blog/${post.slug}`}
                            prefetch={false}
                            className="hover:underline underline-offset-4"
                          >
                            {post.title}
                          </Link>
                        ) : (
                          <a
                            href={`/blog/${post.slug}`}
                            className="hover:underline underline-offset-4"
                          >
                            {post.title}
                          </a>
                        )}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                        {post.excerpt}
                      </p>

                      {post.tags.length > 0 ? (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {post.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="border border-neutral-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-neutral-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="border-t border-neutral-200 px-6 py-4 sm:px-8">
                    {PREBUILT_SLUGS.has(post.slug) ? (
                      <Link
                        href={`/blog/${post.slug}`}
                        prefetch={false}
                        className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        href={`/blog/${post.slug}`}
                        className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-black uppercase hover:underline underline-offset-4"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="arrow-nudge h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
