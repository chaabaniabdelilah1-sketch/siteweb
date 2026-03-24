import Link from "next/link";
import { getWhatsAppLink } from "@/lib/site-config";

type Props = {
  title: string;
  intro: string;
  items: string[];
  jsonLd?: Record<string, unknown>;
};

export function ServicePage({ title, intro, items, jsonLd }: Props) {
  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <main className="mx-auto max-w-5xl px-4 py-14 md:px-6">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">{title}</h1>
        <p className="mt-4 text-muted-foreground">{intro}</p>
        <ul className="mt-8 grid gap-3">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border bg-card p-4 text-sm text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            WhatsApp
          </a>
          <Link
            href="/contact"
            className="rounded-lg border border-border bg-card px-5 py-3 text-center text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Formulaire de contact
          </Link>
        </div>
      </main>
    </>
  );
}
