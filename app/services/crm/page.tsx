import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/ServicePage";
import { buildMetadata } from "@/lib/seo";
import { serviceJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "CRM sur mesure pour PME et ETI",
  description: "Développement CRM personnalisé: pipeline, automatisations, KPI commerciaux.",
  path: "/services/crm",
});

export default function CrmPage() {
  const jsonLd = serviceJsonLd({
    name: "CRM sur mesure",
    description:
      "Développement CRM personnalisé pour PME et ETI : pipeline commercial, automatisations, tableaux de bord.",
    path: "/services/crm",
  });

  return (
    <ServicePage
      jsonLd={jsonLd}
      title="CRM sur mesure — Centralisez et développez votre relation client"
      intro="Nous construisons des CRM adaptés à vos processus de vente réels, avec visibilité complète du pipeline et automatisations ciblées."
      items={[
        "Gestion contacts et comptes",
        "Pipeline commercial visuel",
        "Suivi opportunités et conversion",
        "Automatisation relances et e-mails",
        "KPIs en temps réel",
        "Rôles et permissions",
      ]}
    />
  );
}
