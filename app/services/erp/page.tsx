import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/ServicePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "ERP sur mesure — Pilotage unifié",
  description: "ERP modulaire sur mesure: finance, stock, achats, RH et BI.",
  path: "/services/erp",
});

export default function ErpPage() {
  return (
    <ServicePage
      title="ERP sur mesure — Pilotez votre entreprise depuis une seule plateforme"
      intro="Nous déployons des ERP évolutifs qui centralisent les opérations critiques et améliorent la fiabilité de la donnée."
      items={[
        "Comptabilité & facturation",
        "Stocks et entrepôts",
        "Achats et fournisseurs",
        "RH et paie",
        "Production / MRP",
        "Reporting BI",
      ]}
    />
  );
}
