import type { Metadata } from "next";
import { LegalProse } from "@/components/legal/LegalProse";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Conditions générales d'utilisation",
  description: "CGU du site NexaFlow.",
  path: "/legal/conditions",
});

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Conditions générales d&apos;utilisation
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")} — {siteConfig.legalName}
      </p>
      <LegalProse>
        <p>
          Les présentes CGU régissent l&apos;accès et l&apos;utilisation du site {siteConfig.domain} édité par{" "}
          {siteConfig.legalName}.
        </p>
        <h2>Objet du site</h2>
        <p>
          Le site présente les services de conseil et de développement logiciel (CRM, ERP, e-commerce). Les
          informations sont fournies à titre indicatif et ne constituent pas une offre contractuelle ferme.
        </p>
        <h2>Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus (textes, visuels, marques) est protégé. Toute reproduction non autorisée
          est interdite.
        </p>
        <h2>Limitation de responsabilité</h2>
        <p>
          Nous nous efforçons d&apos;assurer l&apos;exactitude des informations mais ne pouvons garantir
          l&apos;absence d&apos;erreurs. L&apos;utilisation du site se fait sous votre responsabilité.
        </p>
        <h2>Liens externes</h2>
        <p>
          Le site peut contenir des liens vers des sites tiers ; nous ne sommes pas responsables de leur contenu
          ni de leurs politiques.
        </p>
        <h2>Droit applicable</h2>
        <p>
          Sauf disposition impérative contraire, les présentes CGU sont régies par le droit applicable au siège
          de {siteConfig.legalName}. Les litiges relèvent des tribunaux compétents.
        </p>
        <h2>Contact</h2>
        <p>
          Pour toute question : {siteConfig.contactEmail}
        </p>
      </LegalProse>
    </main>
  );
}
