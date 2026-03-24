import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog digitalisation CRM ERP E-commerce",
  description: "Guides et ressources pour les projets de transformation digitale.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">Blog & ressources</h1>
      <div className="mt-8 grid gap-4">
        {blogPosts.map((post) => (
          <article key={post.slug} className="rounded-xl border bg-white p-5">
            <p className="text-xs text-slate-500">{post.category}</p>
            <h2 className="mt-1 text-xl font-semibold">{post.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="mt-4 inline-block text-sm font-semibold text-blue-700">
              Lire l&apos;article
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
