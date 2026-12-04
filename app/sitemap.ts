import type { MetadataRoute } from "next";
import { INITIAL_BLOG_POSTS } from "@/lib/blog-service";

export const dynamic = "force-static";

const BASE_URL = "https://rifathossen47.web.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/projects",
    "/research",
    "/experience",
    "/blog",
    "/studio",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-04"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const blogRoutes = INITIAL_BLOG_POSTS.filter((p) => p.published).map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date("2026-12-04"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
