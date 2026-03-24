import type { Metadata } from "next";
import { ContactEmbeds } from "@/components/contact/ContactEmbeds";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Contact & devis",
  description: "Parlez-nous de votre projet CRM, ERP ou e-commerce.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-foreground">Contact & devis</h1>
      <p className="mt-2 text-muted-foreground">Réponse rapide et cadrage initial offert.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <ContactForm />
          <aside className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Coordonnées</h2>
            <p className="mt-2 text-sm text-muted-foreground">{siteConfig.address}</p>
            <p className="text-sm text-muted-foreground">{siteConfig.contactEmail}</p>
            <p className="text-sm text-muted-foreground">{siteConfig.phone}</p>
          </aside>
        </div>
        <ContactEmbeds />
      </div>
    </main>
  );
}
