import Link from "next/link";
import { getWhatsAppLink, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t bg-slate-950 text-slate-200">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <p className="text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-slate-400">{siteConfig.description}</p>
        </div>
        <div>
          <p className="font-semibold">Liens</p>
          <div className="mt-2 flex flex-col gap-2 text-sm">
            <Link href="/services/crm">Services</Link>
            <Link href="/realisations">Réalisations</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <p className="mt-2 text-sm text-slate-400">{siteConfig.address}</p>
          <p className="text-sm text-slate-400">{siteConfig.contactEmail}</p>
          <a className="mt-3 inline-block rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white" href={getWhatsAppLink()} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
