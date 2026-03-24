/** Blocs marketing homepage / landing — évolutif (CMS plus tard) */

export const stats = [
  { value: "20 jours", label: "économisés en moyenne" },
  { value: "98%", label: "de satisfaction client" },
  { value: "300%", label: "croissance en SEO" },
  { value: "6x", label: "plus rapide à déployer" },
];

export const serviceCards = [
  {
    slug: "crm" as const,
    title: "CRM sur mesure",
    description:
      "Centralisez vos prospects, clients et opportunités dans un flux commercial clair.",
    features: ["Pipeline visuel", "Automatisation relances", "KPI en temps réel"],
    icon: "users",
  },
  {
    slug: "erp" as const,
    title: "ERP intégré",
    description: "Unifiez vos opérations : stocks, achats, finance, RH et reporting.",
    features: ["Modules métier", "Synchronisation CRM", "Hébergement flexible"],
    icon: "layers",
  },
  {
    slug: "ecommerce" as const,
    title: "E-commerce",
    description: "Des boutiques rapides, optimisées conversion, SEO et pilotage commercial.",
    features: ["Paiements multiples", "Gestion commandes", "Connexion ERP/CRM"],
    icon: "shopping",
  },
];

export const testimonials = [
  {
    name: "Sarah El A.",
    role: "Directrice Commerciale",
    company: "Nova Industrie",
    quote:
      "Le nouveau CRM a réduit notre cycle de vente et amélioré la visibilité des équipes.",
  },
  {
    name: "Yassine M.",
    role: "CEO",
    company: "Retailia",
    quote: "Notre boutique est plus rapide et les ventes ont progressé de 35% en 6 mois.",
  },
  {
    name: "Leila K.",
    role: "Responsable IT",
    company: "Medisys",
    quote: "L'ERP a supprimé les doubles saisies et rendu nos process nettement plus fiables.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "0",
    description: "Pour les petites équipes qui débutent.",
    features: [
      "5 utilisateurs inclus",
      "Déploiement basique",
      "Support par email",
      "Intégration GitHub",
    ],
    cta: "Commencer gratuitement",
    popular: false,
  },
  {
    name: "Pro",
    price: "299",
    description: "Pour les équipes en croissance.",
    features: [
      "20 utilisateurs inclus",
      "Déploiement prioritaire",
      "Support prioritaire",
      "Intégrations avancées",
      "Accès API complet",
    ],
    cta: "Démarrer avec Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Sur mesure",
    description: "Pour les grandes organisations.",
    features: [
      "Utilisateurs illimités",
      "SLA garanti",
      "Support dédié 24/7",
      "SSO & SAML",
      "Formation équipe",
      "Audit de sécurité",
    ],
    cta: "Contacter les ventes",
    popular: false,
  },
];

export const faqItems = [
  {
    question: "Quelle est la durée moyenne d'un projet ?",
    answer:
      "La durée dépend de la complexité. Un CRM standard prend 4–6 semaines, un ERP 8–12 semaines, et un e-commerce 6–8 semaines. Nous établissons un planning détaillé lors de la phase de cadrage.",
  },
  {
    question: "Proposez-vous de la maintenance ?",
    answer:
      "Oui, tous nos projets incluent 3 mois de maintenance corrective. Nous proposons ensuite des contrats de maintenance évolutive adaptés à vos besoins.",
  },
  {
    question: "Comment se passe la migration des données ?",
    answer:
      "Nous analysons vos données existantes, proposons un plan de migration et effectuons des tests complets avant la mise en production. La transition se fait sans interruption de service.",
  },
  {
    question: "Puis-je personnaliser ma solution après livraison ?",
    answer:
      "Absolument. Nos solutions sont construites sur des architectures modulaires. Vous pouvez ajouter des fonctionnalités, modifier des workflows ou intégrer de nouveaux outils à tout moment.",
  },
  {
    question: "Quelles technologies utilisez-vous ?",
    answer:
      "Nous utilisons des technologies modernes et éprouvées : Next.js, React, Node.js, PostgreSQL, et des plateformes cloud sécurisées. Chaque stack est choisi selon les besoins spécifiques du projet.",
  },
];

export const features = [
  {
    title: "Performance optimale",
    description:
      "Nos applications sont optimisées pour des temps de chargement ultra-rapides et une expérience utilisateur fluide.",
    icon: "zap",
  },
  {
    title: "Sécurité renforcée",
    description:
      "Protection des données avec chiffrement de bout en bout, authentification multi-facteurs et audits réguliers.",
    icon: "shield",
  },
  {
    title: "Intégration transparente",
    description: "Connectez facilement vos outils existants grâce à nos APIs et webhooks standards.",
    icon: "plug",
  },
  {
    title: "Scalabilité illimitée",
    description: "Architecture cloud-native qui évolue automatiquement selon vos besoins.",
    icon: "trending",
  },
  {
    title: "Analytics avancés",
    description: "Tableaux de bord en temps réel pour piloter votre activité avec précision.",
    icon: "chart",
  },
  {
    title: "Support réactif",
    description: "Une équipe d'experts disponible pour vous accompagner à chaque étape.",
    icon: "headphones",
  },
];

/** Noms pour bandeau « confiance » — remplacer par logos clients réels dans `public/images/logos/` */
export const trustedCompanies = [
  { name: "Nova Industrie", logo: "/images/logos/logo-1.svg" },
  { name: "Retailia", logo: "/images/logos/logo-2.svg" },
  { name: "Medisys", logo: "/images/logos/logo-3.svg" },
  { name: "Bloom", logo: "/images/logos/logo-4.svg" },
  { name: "Atlas Log", logo: "/images/logos/logo-5.svg" },
  { name: "TechMaroc", logo: "/images/logos/logo-6.svg" },
];
