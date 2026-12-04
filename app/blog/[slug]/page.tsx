import type { Metadata } from "next";
import { INITIAL_BLOG_POSTS } from "@/lib/blog-service";
import BlogDetailClient from "./BlogDetailClient";

export const metadata: Metadata = {
  title: "Technical Article",
  description: "Engineering notes and research case studies by Md. Rifat Hossen.",
};

export function generateStaticParams() {
  return [
    ...INITIAL_BLOG_POSTS.map((post) => ({ slug: post.slug })),
    { slug: "_" }, // Fallback static shell rewritten by Firebase Hosting (/blog/** -> /blog/_.html)
  ];
}

export default function BlogDetailPage() {
  return <BlogDetailClient />;
}
