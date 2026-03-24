import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Processus de travail",
  description: "Audit, UX, développement, recette et déploiement avec accompagnement.",
  path: "/processus",
});

const steps = [
  "Audit & cadrage",
  "UX et maquettes",
  "Développement agile",
  "Tests & recette",
  "Déploiement & formation",
];

export default function ProcessPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">Processus de travail</h1>
      <div className="mt-8 grid gap-4">
        {steps.map((step, idx) => (
          <article key={step} className="rounded-xl border bg-white p-5">
            <p className="text-sm font-semibold text-blue-700">Étape {idx + 1}</p>
            <h2 className="mt-1 text-xl font-semibold">{step}</h2>
          </article>
        ))}
      </div>
    </main>
  );
}
