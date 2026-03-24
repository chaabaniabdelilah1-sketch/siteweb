import type { Metadata } from "next";
import { LegalProse } from "@/components/legal/LegalProse";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description: "Traitement des données personnelles et droits RGPD — NexaFlow.",
  path: "/legal/confidentialite",
});

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Politique de confidentialité</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")} — {siteConfig.legalName}
      </p>
      <LegalProse>
        <p>
          La présente politique décrit comment {siteConfig.legalName} (« nous ») traite les données personnelles
          collectées via le site {siteConfig.domain}, notamment lors de l&apos;utilisation du formulaire de
          contact.
        </p>
        <h2>Responsable du traitement</h2>
        <p>
          {siteConfig.legalName} — {siteConfig.address} — {siteConfig.contactEmail}
        </p>
        <h2>Données collectées</h2>
        <ul>
          <li>Identité et coordonnées : nom, prénom, e-mail, téléphone</li>
          <li>Informations projet : type de besoin, secteur, délai, message</li>
          <li>Données techniques : journaux serveur, adresse IP (sécurité et anti-spam)</li>
        </ul>
        <h2>Finalités et bases légales</h2>
        <ul>
          <li>Réponse à votre demande de contact — intérêt légitime / exécution de mesures précontractuelles</li>
          <li>Sécurité du site et lutte contre le spam — intérêt légitime</li>
          <li>Mesure d&apos;audience (uniquement après consentement cookies) — consentement</li>
        </ul>
        <h2>Durée de conservation</h2>
        <p>
          Les messages de contact sont conservés le temps nécessaire au traitement de la demande puis archivés
          selon les obligations légales applicables (comptabilité, litiges).
        </p>
        <h2>Vos droits</h2>
        <p>
          Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
          de limitation, d&apos;opposition et de portabilité. Pour exercer vos droits : {siteConfig.contactEmail}.
          Réclamation auprès de l&apos;autorité de protection des données compétente.
        </p>
        <h2>Sous-traitants</h2>
        <p>
          Les données peuvent être hébergées par notre prestataire d&apos;hébergement et transmises à des
          services tiers strictement nécessaires (ex. envoi d&apos;e-mails transactionnels, analytics si
          consenti), dans le respect du RGPD.
        </p>
      </LegalProse>
    </main>
  );
}
