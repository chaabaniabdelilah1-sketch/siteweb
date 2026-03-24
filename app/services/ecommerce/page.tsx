import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/ServicePage";
import { buildMetadata } from "@/lib/seo";
import { serviceJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Création boutique e-commerce performante",
  description: "E-commerce sur mesure: conversion, SEO technique et synchronisation ERP/CRM.",
  path: "/services/ecommerce",
});

export default function EcommercePage() {
  const jsonLd = serviceJsonLd({
    name: "E-commerce sur mesure",
    description:
      "Boutiques en ligne performantes : conversion, paiements, SEO technique et lien ERP/CRM.",
    path: "/services/ecommerce",
  });

  return (
    <ServicePage
      jsonLd={jsonLd}
      title="E-commerce — Des boutiques qui vendent"
      intro="Nous réalisons des plateformes e-commerce rapides, orientées conversion et connectées à vos systèmes métiers."
      items={[
        "Catalogue produits illimité",
        "Paiement multi-méthodes",
        "Gestion commandes, retours, remboursements",
        "Programme fidélité et promos",
        "SEO technique et vitesse",
        "Synchronisation ERP/CRM",
      ]}
    />
  );
}
