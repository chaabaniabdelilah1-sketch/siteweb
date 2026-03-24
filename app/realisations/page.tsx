import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/realisations/PortfolioGrid";
import { projects } from "@/content/site-content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos réalisations CRM ERP E-commerce",
  description: "Études de cas avec résultats chiffrés — filtres par type et secteur.",
  path: "/realisations",
});

export default function RealisationsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Réalisations", path: "/realisations" },
  ]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <h1 className="text-4xl font-bold tracking-tight text-foreground">Nos réalisations</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Projets CRM, ERP et e-commerce livrés avec des résultats mesurables. Utilisez les filtres pour affiner.
      </p>
      <div className="mt-10">
        <PortfolioGrid projects={projects} />
      </div>
    </main>
  );
}
