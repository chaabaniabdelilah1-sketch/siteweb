export type DemoTemplateCategory = "restaurant" | "hotel" | "medical";

export type DemoTemplate = {
  id: string;
  title: string;
  description: string;
  category: DemoTemplateCategory;
  tags: string[];
  /** Tailwind classes for the preview block (gradient + accents) */
  previewClassName: string;
  /** Optional overlay pattern */
  patternClassName?: string;
};

export const demoTemplateCategories: { id: DemoTemplateCategory | "all"; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "restaurant", label: "Restaurant" },
  { id: "hotel", label: "Hôtel" },
  { id: "medical", label: "Médical" },
];

export const demoTemplates: DemoTemplate[] = [
  {
    id: "restaurant-bistro",
    title: "Bistro & réservations",
    description:
      "Menus saisonniers, réservation en ligne et fidélisation. Idéal pour restaurants et concepts food.",
    category: "restaurant",
    tags: ["Réservations", "Menu digital", "E-commerce"],
    previewClassName:
      "from-amber-500/90 via-orange-600/80 to-rose-700/90 dark:from-amber-600/80 dark:via-orange-700/70 dark:to-rose-900/90",
    patternClassName:
      "bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15)_0%,transparent_50%)]",
  },
  {
    id: "hotel-boutique",
    title: "Hôtel boutique",
    description:
      "Expérience luxe : chambres, spa, conciergerie et parcours guest fluide sur tous les écrans.",
    category: "hotel",
    tags: ["Booking", "CRM", "Paiement"],
    previewClassName:
      "from-slate-700 via-slate-800 to-zinc-900 dark:from-slate-800 dark:via-zinc-900 dark:to-black",
    patternClassName:
      "bg-[linear-gradient(135deg,rgba(212,175,55,0.12)_0%,transparent_45%,rgba(212,175,55,0.08)_100%)]",
  },
  {
    id: "clinic-care",
    title: "Clinique & santé",
    description:
      "Prise de rendez-vous, dossiers patients et contenu rassurant. Conçu pour la confiance et la clarté.",
    category: "medical",
    tags: ["RDV", "Conformité", "Accessibilité"],
    previewClassName:
      "from-sky-500/85 via-blue-600/80 to-cyan-700/90 dark:from-sky-600/70 dark:via-blue-800/80 dark:to-cyan-900/90",
    patternClassName:
      "bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,transparent_40%)]",
  },
  {
    id: "restaurant-fine",
    title: "Fine dining",
    description:
      "Carte dégustation, accords mets-vins et événements privés — mise en avant visuelle premium.",
    category: "restaurant",
    tags: ["Événements", "CRM", "Newsletter"],
    previewClassName:
      "from-amber-600/90 via-red-800/85 to-stone-900/95 dark:from-amber-700/80 dark:via-red-900/75 dark:to-stone-950",
    patternClassName: "bg-[radial-gradient(ellipse_at_bottom,rgba(251,191,36,0.2)_0%,transparent_55%)]",
  },
  {
    id: "hotel-resort",
    title: "Resort & séjour",
    description:
      "Offres packages, carte interactive des services et upsell intelligent tout au long du séjour.",
    category: "hotel",
    tags: ["Packages", "Upsell", "Multilingue"],
    previewClassName:
      "from-indigo-900 via-slate-800 to-emerald-950/90 dark:from-indigo-950 dark:via-slate-900 dark:to-emerald-950",
    patternClassName:
      "bg-[linear-gradient(120deg,rgba(52,211,153,0.1)_0%,transparent_50%,rgba(99,102,241,0.12)_100%)]",
  },
  {
    id: "medical-dental",
    title: "Cabinet dentaire",
    description:
      "Prise de RDV simplifiée, rappels automatiques et présentation des soins avec un ton rassurant.",
    category: "medical",
    tags: ["RDV", "Rappels", "SEO local"],
    previewClassName:
      "from-teal-500/80 via-cyan-600/85 to-slate-800/95 dark:from-teal-700/70 dark:via-cyan-800/75 dark:to-slate-950",
    patternClassName: "bg-[radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.1)_0%,transparent_45%)]",
  },
];
