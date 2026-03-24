import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/content/site-content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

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

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Réalisations", path: "/realisations" },
    { name: project.title, path: `/realisations/${project.slug}` },
  ]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 md:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-border bg-muted">
        <Image
          src={project.coverImage}
          alt={project.coverImageAlt}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 896px) 100vw, 896px"
        />
      </div>
      <h1 className="mt-8 text-4xl font-bold tracking-tight text-foreground">{project.title}</h1>
      <p className="mt-2 text-muted-foreground">
        {project.type} · {project.sector}
      </p>
      <section className="mt-8 grid gap-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-xl font-semibold text-foreground">Le défi</h2>
          <p className="mt-2 text-foreground/90">{project.challenge}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-xl font-semibold text-foreground">Notre solution</h2>
          <p className="mt-2 text-foreground/90">{project.solution}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-xl font-semibold text-foreground">Résultats mesurables</h2>
          <ul className="mt-2 list-inside list-disc text-foreground/90">
            {project.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
