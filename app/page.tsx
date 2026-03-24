import type { Metadata } from "next";
import {
  HeroSection,
  SocialProofSection,
  FeaturesSection,
  ServicesPreviewSection,
  InteractiveUISection,
  PricingSection,
  TestimonialsSection,
  FAQSection,
  CTASection,
} from "@/components/sections/HomeSections";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Agence CRM ERP E-commerce Maroc | NexaFlow",
  description: "Developpement web sur mesure CRM, ERP et e-commerce pour PME et ETI.",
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
      <SocialProofSection />
      <FeaturesSection />
      <ServicesPreviewSection />
      <InteractiveUISection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
