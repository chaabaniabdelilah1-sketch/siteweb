import { getSiteUrl } from "@/lib/env";

const domain = getSiteUrl();

export const siteConfig = {
  name: "NexaFlow Agency",
  domain,
  description:
    "Agence web spécialisée CRM, ERP et e-commerce sur mesure pour PME et ETI.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+212600000000",
  whatsappMessage: "Bonjour, je souhaite discuter d'un projet digital.",
  /** Affichage public (utiliser NEXT_PUBLIC_CONTACT_EMAIL dans .env) */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@example.com",
  phone: "+212 6 00 00 00 00",
  address: "Casablanca, Maroc",
  /** Legal entity name for policies */
  legalName: "NexaFlow Agency",
};

/** Liens mega-menu Services (desktop) */
export const serviceNavLinks = [
  {
    href: "/services/crm",
    label: "CRM sur mesure",
    description: "Pipeline, automatisations, KPIs commerciaux.",
  },
  {
    href: "/services/erp",
    label: "ERP intégré",
    description: "Finance, stocks, achats, RH et BI.",
  },
  {
    href: "/services/ecommerce",
    label: "E-commerce",
    description: "Boutiques rapides, conversion, synchronisation métier.",
  },
] as const;

export const navItems = [
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/blog", label: "Blog" },
];

export function getWhatsAppLink(customMessage?: string) {
  const text = encodeURIComponent(customMessage ?? siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber.replace("+", "")}?text=${text}`;
}
