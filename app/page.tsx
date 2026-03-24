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
import { TemplatesDemoSection } from "@/components/templates/TemplatesDemoSection";
import { faqItems } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";
import { faqJsonLd, organizationJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Agence CRM ERP E-commerce Maroc | NexaFlow",
  description: "Développement web sur mesure CRM, ERP et e-commerce pour PME et ETI.",
  path: "/",
});

export default function HomePage() {
  const organization = organizationJsonLd();
  const faq = faqJsonLd(faqItems);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <HeroSection />
      <SocialProofSection />
      <FeaturesSection />
      <ServicesPreviewSection />
      <InteractiveUISection />
      <TemplatesDemoSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
