"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { DemoTemplate } from "@/content/demo-templates";

type Props = {
  template: DemoTemplate;
  index: number;
};

function MockBrowserChrome() {
  return (
    <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/20 px-3 py-2 backdrop-blur-sm">
      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
      <div className="ml-3 h-5 flex-1 max-w-[55%] rounded bg-white/10" />
    </div>
  );
}

function MockPageContent({ category }: { category: DemoTemplate["category"] }) {
  return (
    <div className="relative flex flex-1 flex-col gap-2 p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="h-8 w-24 rounded-md bg-white/15" />
        <div className="h-8 w-8 rounded-full bg-white/20" />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <div className="col-span-2 h-16 rounded-lg bg-white/10" />
        <div className="h-16 rounded-lg bg-white/15" />
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2">
        <div className="h-10 rounded-lg bg-white/10" />
        <div className="h-10 rounded-lg bg-white/15" />
      </div>
      {category === "hotel" ? (
        <div className="absolute bottom-3 right-3 h-10 w-10 rounded-full border border-amber-400/30 bg-amber-400/10" />
      ) : null}
      {category === "medical" ? (
        <div className="absolute right-4 top-12 h-12 w-12 rounded-full border-2 border-white/20" />
      ) : null}
    </div>
  );
}

export function TemplateDemoCard({ template, index }: Props) {
  const contactHref = `/contact?template=${encodeURIComponent(template.id)}`;
  const previewHref = `/contact?demo=${encodeURIComponent(template.id)}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] } }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/10"
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${template.previewClassName} ${template.patternClassName ?? ""}`}
        />
        <div className="absolute inset-0 flex flex-col bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
        <div className="relative flex h-full flex-col text-white">
          <MockBrowserChrome />
          <MockPageContent category={template.category} />
        </div>
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">{template.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {template.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {template.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            href={previewHref}
            className="inline-flex flex-1 items-center justify-center rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Aperçu live
          </Link>
          <Link
            href={contactHref}
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Utiliser ce modèle
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
