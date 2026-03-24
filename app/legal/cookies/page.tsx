import type { Metadata } from "next";
import { LegalProse } from "@/components/legal/LegalProse";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique cookies",
  description: "Cookies et traceurs utilisés sur le site NexaFlow.",
  path: "/legal/cookies",
});

export default function CookiesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Politique cookies</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")} — {siteConfig.legalName}
      </p>
      <LegalProse>
        <p>
          Cette politique explique comment {siteConfig.legalName} utilise des cookies et technologies similaires
          sur {siteConfig.domain}.
        </p>
        <h2>Cookies strictement nécessaires</h2>
        <p>
          Indispensables au fonctionnement du site (sécurité, préférences de session, consentement). Ils ne
          nécessitent pas de consentement préalable au sens de la directive ePrivacy lorsqu&apos;ils sont
          strictement nécessaires.
        </p>
        <h2>Cookies de mesure d&apos;audience</h2>
        <p>
          Des outils comme Google Analytics 4 peuvent être déposés <strong>uniquement après votre accord</strong>{" "}
          via la bannière cookies. Vous pouvez retirer votre consentement en supprimant les données locales du
          site dans votre navigateur.
        </p>
        <h2>Finalités</h2>
        <ul>
          <li>Mesurer la fréquentation et améliorer l&apos;expérience utilisateur</li>
          <li>Comprendre l&apos;origine du trafic (campagnes, SEO)</li>
        </ul>
        <h2>Durée</h2>
        <p>
          Les cookies de mesure sont configurés pour une durée limitée conformément aux recommandations des
          éditeurs (souvent 13 mois max pour la conservation des données analytics).
        </p>
        <h2>Vos choix</h2>
        <p>
          Paramétrez votre navigateur pour bloquer les cookies (peut affecter certaines fonctionnalités).
          Contact : {siteConfig.contactEmail}
        </p>
      </LegalProse>
    </main>
  );
}
