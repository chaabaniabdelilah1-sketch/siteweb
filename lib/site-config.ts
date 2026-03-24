export const siteConfig = {
  name: "NexaFlow Agency",
  domain: "https://example.com",
  description:
    "Agence web spécialisée CRM, ERP et e-commerce sur mesure pour PME et ETI.",
  whatsappNumber: "+212600000000",
  whatsappMessage: "Bonjour, je souhaite discuter d'un projet digital.",
  contactEmail: "contact@example.com",
  phone: "+212 6 00 00 00 00",
  address: "Casablanca, Maroc",
};

export const navItems = [
  { href: "/services/crm", label: "CRM" },
  { href: "/services/erp", label: "ERP" },
  { href: "/services/ecommerce", label: "E-commerce" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/blog", label: "Blog" },
];

export function getWhatsAppLink(customMessage?: string) {
  const text = encodeURIComponent(customMessage ?? siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber.replace("+", "")}?text=${text}`;
}
