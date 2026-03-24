import Link from "next/link";
import { getWhatsAppLink } from "@/lib/site-config";

type Props = {
  title: string;
  intro: string;
  items: string[];
};

export function ServicePage({ title, intro, items }: Props) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-4 text-slate-600">{intro}</p>
      <ul className="mt-8 grid gap-3">
        {items.map((item) => (
          <li key={item} className="rounded-lg border bg-white p-4 text-sm text-slate-700">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="rounded-lg bg-orange-500 px-5 py-3 text-center font-semibold text-white">
          WhatsApp
        </a>
        <Link href="/contact" className="rounded-lg border px-5 py-3 text-center font-semibold">
          Formulaire de contact
        </Link>
      </div>
    </main>
  );
}
