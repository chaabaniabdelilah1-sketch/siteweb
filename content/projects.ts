import type { PortfolioProject } from "./types";

/** Études de cas — remplacer images par assets réels */
export const projects: PortfolioProject[] = [
  {
    slug: "crm-industrie-nova",
    title: "CRM Industrie Nova",
    type: "CRM",
    sector: "Industrie",
    result: "Taux de conversion +22%",
    challenge: "Visibilité limitée sur les opportunités et relances manuelles.",
    solution: "Pipeline visuel, relances automatiques, reporting commercial en direct.",
    outcomes: ["+22% conversion", "-30% temps administratif", "Adoption équipe 100%"],
    coverImage: "/images/portfolio/crm-industrie.svg",
    coverImageAlt: "Aperçu interface CRM pipeline commercial",
  },
  {
    slug: "erp-retailia",
    title: "ERP Retailia",
    type: "ERP",
    sector: "Retail",
    result: "Ruptures stock -60%",
    challenge: "Systèmes fragmentés entre achats, stock et finance.",
    solution: "ERP modulaire unifié avec workflows d'approvisionnement.",
    outcomes: ["-60% ruptures", "Clôture plus rapide", "Pilotage multi-sites"],
    coverImage: "/images/portfolio/erp-retail.svg",
    coverImageAlt: "Tableau de bord ERP stocks et achats",
  },
  {
    slug: "eshop-bloom",
    title: "E-shop Bloom",
    type: "E-commerce",
    sector: "Beauté",
    result: "CA +35% en 6 mois",
    challenge: "Site lent et faible conversion mobile.",
    solution: "Refonte UX, optimisation checkout, synchronisation stock ERP.",
    outcomes: ["+35% CA", "LCP < 2.2s", "+18% conversion mobile"],
    coverImage: "/images/portfolio/ecommerce-beaute.svg",
    coverImageAlt: "Boutique en ligne produits beauté",
  },
];

export const portfolioTypes = ["Tous", "CRM", "ERP", "E-commerce"] as const;
export const portfolioSectors = ["Tous", "Industrie", "Retail", "Beauté", "Santé", "Services"] as const;
