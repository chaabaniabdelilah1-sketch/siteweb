import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} | Étude de cas`,
    description: `${project.challenge} Résultat: ${project.result}`,
    path: `/realisations/${project.slug}`,
  });
}

export default function RealisationDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">{project.title}</h1>
      <p className="mt-2 text-slate-600">{project.type} · {project.sector}</p>
      <section className="mt-8 grid gap-6">
        <div className="rounded-xl border bg-white p-5">
          <h2 className="text-xl font-semibold">Le défi</h2>
          <p className="mt-2 text-slate-700">{project.challenge}</p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <h2 className="text-xl font-semibold">Notre solution</h2>
          <p className="mt-2 text-slate-700">{project.solution}</p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <h2 className="text-xl font-semibold">Résultats mesurables</h2>
          <ul className="mt-2 list-inside list-disc text-slate-700">
            {project.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
