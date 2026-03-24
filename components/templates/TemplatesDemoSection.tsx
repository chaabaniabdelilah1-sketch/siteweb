"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  demoTemplateCategories,
  demoTemplates,
  type DemoTemplateCategory,
} from "@/content/demo-templates";
import { TemplateDemoCard } from "@/components/templates/TemplateDemoCard";
import { getWhatsAppLink } from "@/lib/site-config";

export function TemplatesDemoSection() {
  const [filter, setFilter] = useState<DemoTemplateCategory | "all">("all");

  const filtered = useMemo(() => {
    if (filter === "all") return demoTemplates;
    return demoTemplates.filter((t) => t.category === filter);
  }, [filter]);

  return (
    <section className="relative overflow-hidden border-y border-border bg-gradient-to-b from-background via-muted/20 to-background py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.35] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_60%,transparent_100%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Galerie
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Explore Our Demo Templates
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-pretty text-base text-muted-foreground md:text-lg"
          >
            Industry-ready layouts for restaurants, hotels, and clinics — polished UI, fast performance, and
            conversion-focused patterns you can brand as your own.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filtrer les modèles"
        >
          {demoTemplateCategories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {filtered.map((template, index) => (
            <TemplateDemoCard key={template.id} template={template} index={index} />
          ))}
        </motion.div>

        {filtered.length === 0 ? (
          <p className="mt-8 text-center text-sm text-muted-foreground">Aucun modèle dans cette catégorie.</p>
        ) : null}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 rounded-3xl border border-border bg-card/80 p-8 shadow-lg backdrop-blur-sm md:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8"
        >
          <div className="max-w-xl">
            <h3 className="text-xl font-semibold text-foreground md:text-2xl">
              Lancez votre projet avec nous
            </h3>
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              Choisissez un point de départ, nous adaptons le design, les intégrations et le contenu à votre
              marque — livraison agile et accompagnement inclus.
            </p>
          </div>
          <div className="mt-6 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Demander un devis
            </Link>
            <a
              href={getWhatsAppLink("Bonjour, je souhaite parler d'un site à partir de vos démos.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
