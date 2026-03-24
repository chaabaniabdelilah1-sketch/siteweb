import { getWhatsAppLink } from "@/lib/site-config";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppLink("Bonjour, je souhaite un devis pour mon projet.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Nous contacter sur WhatsApp"
      className="fixed bottom-5 right-5 z-[9999] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-xl text-white shadow-lg shadow-green-400/40 transition hover:scale-105"
    >
      WA
    </a>
  );
}
