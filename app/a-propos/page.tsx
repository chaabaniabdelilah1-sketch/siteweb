import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos de NexaFlow",
  description: "Notre histoire, équipe et valeurs pour accompagner votre digitalisation.",
  path: "/a-propos",
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">À propos</h1>
      <p className="mt-4 text-slate-700">
        Nous accompagnons les PME et ETI dans leur transformation digitale avec une approche orientée impact métier.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border bg-white p-5"><h2 className="text-xl font-semibold">Notre histoire</h2><p className="mt-2 text-sm text-slate-600">8 ans de projets CRM, ERP et e-commerce en Afrique et Europe.</p></article>
        <article className="rounded-xl border bg-white p-5"><h2 className="text-xl font-semibold">Nos valeurs</h2><p className="mt-2 text-sm text-slate-600">Transparence, rigueur, partenariat long terme et innovation continue.</p></article>
      </div>
    </main>
  );
}
