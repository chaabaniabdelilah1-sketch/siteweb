"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { PortfolioProject } from "@/content/types";
import { portfolioSectors, portfolioTypes } from "@/content/projects";

type Props = {
  projects: PortfolioProject[];
};

export function PortfolioGrid({ projects }: Props) {
  const [typeFilter, setTypeFilter] = useState<string>("Tous");
  const [sectorFilter, setSectorFilter] = useState<string>("Tous");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const okType =
        typeFilter === "Tous" ||
        p.type === typeFilter ||
        (typeFilter === "E-commerce" && p.type === "E-commerce");
      const okSector = sectorFilter === "Tous" || p.sector === sectorFilter;
      return okType && okSector;
    });
  }, [projects, typeFilter, sectorFilter]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Type</span>
          {portfolioTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                typeFilter === t
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:bg-accent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Secteur</span>
          {portfolioSectors.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSectorFilter(s)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                sectorFilter === s
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:bg-accent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-muted-foreground">Aucun projet pour ces filtres.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <Link href={`/realisations/${project.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={project.coverImage}
                    alt={project.coverImageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-muted-foreground">
                    {project.type} · {project.sector}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-foreground">{project.title}</h2>
                  <p className="mt-2 text-sm text-primary">{project.result}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-primary">
                    Voir le cas →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
