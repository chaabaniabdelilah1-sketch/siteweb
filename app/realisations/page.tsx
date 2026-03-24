import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos réalisations CRM ERP E-commerce",
  description: "Études de cas avec résultats chiffrés.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">Nos réalisations</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article key={project.slug} className="rounded-xl border bg-white p-5">
            <p className="text-xs text-slate-500">{project.type} · {project.sector}</p>
            <h2 className="mt-2 text-lg font-semibold">{project.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{project.result}</p>
            <Link href={`/realisations/${project.slug}`} className="mt-4 inline-block text-sm font-semibold text-blue-700">
              Voir le cas
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
