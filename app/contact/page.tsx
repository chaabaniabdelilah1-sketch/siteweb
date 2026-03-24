import type { Metadata } from "next";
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
    <main className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">Contact & devis</h1>
      <p className="mt-2 text-slate-600">Réponse rapide et cadrage initial offert.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr]">
        <ContactForm />
        <aside className="rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-semibold">Informations</h2>
          <p className="mt-2 text-sm text-slate-600">{siteConfig.address}</p>
          <p className="text-sm text-slate-600">{siteConfig.contactEmail}</p>
          <p className="text-sm text-slate-600">{siteConfig.phone}</p>
        </aside>
      </div>
    </main>
  );
}
