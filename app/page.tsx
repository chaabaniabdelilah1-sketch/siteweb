import type { Metadata } from "next";
import {
  HeroSection,
  ServicesPreviewSection,
  StatsSection,
  TestimonialsSection,
} from "@/components/sections/HomeSections";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { getWhatsAppLink, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Agence CRM ERP E-commerce Maroc | NexaFlow",
  description: "Développement web sur mesure CRM, ERP et e-commerce pour PME et ETI.",
  path: "/",
});

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.domain,
    contactPoint: [{ "@type": "ContactPoint", telephone: siteConfig.phone, contactType: "sales" }],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HeroSection />
      <StatsSection />
      <ServicesPreviewSection />
      <TestimonialsSection />
      <section className="py-14">
        <div className="mx-auto max-w-6xl rounded-2xl bg-blue-700 px-6 py-12 text-center text-white">
          <h2 className="text-3xl font-semibold">Prêt à lancer votre projet ?</h2>
          <p className="mt-2 text-blue-100">Parlons de vos objectifs et de votre feuille de route digitale.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="rounded-lg bg-orange-500 px-5 py-3 font-semibold">
              Discuter sur WhatsApp
            </a>
            <Link href="/contact" className="rounded-lg border border-blue-200 px-5 py-3 font-semibold">
              Formulaire de contact
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
