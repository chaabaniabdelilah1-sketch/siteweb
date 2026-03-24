export const stats = [
  { value: "20 jours", label: "economises en moyenne" },
  { value: "98%", label: "de satisfaction client" },
  { value: "300%", label: "croissance en SEO" },
  { value: "6x", label: "plus rapide a deployer" },
];

export const serviceCards = [
  {
    slug: "crm",
    title: "CRM sur mesure",
    description: "Centralisez vos prospects, clients et opportunites dans un flux commercial clair.",
    features: ["Pipeline visuel", "Automatisation relances", "KPI en temps reel"],
    icon: "users",
  },
  {
    slug: "erp",
    title: "ERP integre",
    description: "Unifiez vos operations: stocks, achats, finance, RH et reporting.",
    features: ["Modules metier", "Synchronisation CRM", "Hebergement flexible"],
    icon: "layers",
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    description: "Des boutiques rapides, optimisees conversion, SEO et pilotage commercial.",
    features: ["Paiements multiples", "Gestion commandes", "Connexion ERP/CRM"],
    icon: "shopping",
  },
];

export const testimonials = [
  {
    name: "Sarah El A.",
    role: "Directrice Commerciale",
    company: "Nova Industrie",
    quote: "Le nouveau CRM a reduit notre cycle de vente et ameliore la visibilite des equipes.",
  },
  {
    name: "Yassine M.",
    role: "CEO",
    company: "Retailia",
    quote: "Notre boutique est plus rapide et les ventes ont progresse de 35% en 6 mois.",
  },
  {
    name: "Leila K.",
    role: "Responsable IT",
    company: "Medisys",
    quote: "L'ERP a supprime les doubles saisies et rendu nos process nettement plus fiables.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "0",
    description: "Pour les petites equipes qui debutent.",
    features: [
      "5 utilisateurs inclus",
      "Deploiement basique",
      "Support par email",
      "Integration GitHub",
    ],
    cta: "Commencer gratuitement",
    popular: false,
  },
  {
    name: "Pro",
    price: "299",
    description: "Pour les equipes en croissance.",
    features: [
      "20 utilisateurs inclus",
      "Deploiement prioritaire",
      "Support prioritaire",
      "Integrations avancees",
      "Acces API complet",
    ],
    cta: "Demarrer avec Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Sur mesure",
    description: "Pour les grandes organisations.",
    features: [
      "Utilisateurs illimites",
      "SLA garanti",
      "Support dedie 24/7",
      "SSO & SAML",
      "Formation equipe",
      "Audit de securite",
    ],
    cta: "Contacter les ventes",
    popular: false,
  },
];

export const faqItems = [
  {
    question: "Quelle est la duree moyenne d'un projet?",
    answer: "La duree depend de la complexite. Un CRM standard prend 4-6 semaines, un ERP 8-12 semaines, et un e-commerce 6-8 semaines. Nous etablissons un planning detaille lors de la phase de cadrage.",
  },
  {
    question: "Proposez-vous de la maintenance?",
    answer: "Oui, tous nos projets incluent 3 mois de maintenance corrective. Nous proposons ensuite des contrats de maintenance evolutive adaptes a vos besoins.",
  },
  {
    question: "Comment se passe la migration des donnees?",
    answer: "Nous analysons vos donnees existantes, proposons un plan de migration et effectuons des tests complets avant la mise en production. La transition se fait sans interruption de service.",
  },
  {
    question: "Puis-je personnaliser ma solution apres livraison?",
    answer: "Absolument. Nos solutions sont construites sur des architectures modulaires. Vous pouvez ajouter des fonctionnalites, modifier des workflows ou integrer de nouveaux outils a tout moment.",
  },
  {
    question: "Quelles technologies utilisez-vous?",
    answer: "Nous utilisons des technologies modernes et eprouvees: Next.js, React, Node.js, PostgreSQL, et des plateformes cloud securisees. Chaque stack est choisi selon les besoins specifiques du projet.",
  },
];

export const features = [
  {
    title: "Performance optimale",
    description: "Nos applications sont optimisees pour des temps de chargement ultra-rapides et une experience utilisateur fluide.",
    icon: "zap",
  },
  {
    title: "Securite renforcee",
    description: "Protection des donnees avec chiffrement de bout en bout, authentification multi-facteurs et audits reguliers.",
    icon: "shield",
  },
  {
    title: "Integration transparente",
    description: "Connectez facilement vos outils existants grace a nos APIs et webhooks standards.",
    icon: "plug",
  },
  {
    title: "Scalabilite illimitee",
    description: "Architecture cloud-native qui evolue automatiquement selon vos besoins.",
    icon: "trending",
  },
  {
    title: "Analytics avances",
    description: "Tableaux de bord en temps reel pour piloter votre activite avec precision.",
    icon: "chart",
  },
  {
    title: "Support reactif",
    description: "Une equipe d'experts disponible pour vous accompagner a chaque etape.",
    icon: "headphones",
  },
];

export const projects = [
  {
    slug: "crm-industrie-nova",
    title: "CRM Industrie Nova",
    type: "CRM",
    sector: "Industrie",
    result: "Taux de conversion +22%",
    challenge: "Visibilite limitee sur les opportunites et relances manuelles.",
    solution: "Pipeline visuel, relances automatiques, reporting commercial en direct.",
    outcomes: ["+22% conversion", "-30% temps administratif", "Adoption equipe 100%"],
  },
  {
    slug: "erp-retailia",
    title: "ERP Retailia",
    type: "ERP",
    sector: "Retail",
    result: "Ruptures stock -60%",
    challenge: "Systemes fragmentes entre achats, stock et finance.",
    solution: "ERP modulaire unifie avec workflows d'approvisionnement.",
    outcomes: ["-60% ruptures", "Cloture plus rapide", "Pilotage multi-sites"],
  },
  {
    slug: "eshop-bloom",
    title: "E-shop Bloom",
    type: "E-commerce",
    sector: "Beaute",
    result: "CA +35% en 6 mois",
    challenge: "Site lent et faible conversion mobile.",
    solution: "Refonte UX, optimisation checkout, synchronisation stock ERP.",
    outcomes: ["+35% CA", "LCP < 2.2s", "+18% conversion mobile"],
  },
];

export const blogPosts = [
  {
    slug: "5-signes-crm",
    title: "5 signes que votre equipe a besoin d'un CRM",
    category: "CRM",
    excerpt: "Comment detecter les frictions commerciales avant qu'elles ne freinent la croissance.",
    content:
      "Un CRM devient indispensable lorsque le suivi commercial depend de fichiers disperses, que les relances manquent de regularite et que le pilotage des performances reste approximatif.",
  },
  {
    slug: "choisir-erp-2025",
    title: "Comment choisir son ERP en 2025",
    category: "ERP",
    excerpt: "Les criteres cles pour selectionner un ERP aligne a votre metier.",
    content:
      "Le bon ERP s'evalue sur la couverture fonctionnelle reelle, la capacite d'integration, l'ergonomie pour les equipes et le cout total de possession.",
  },
  {
    slug: "checklist-lancement-boutique",
    title: "Checklist de lancement boutique en ligne",
    category: "E-commerce",
    excerpt: "La checklist operationnelle pour lancer une boutique prete a vendre.",
    content:
      "Avant mise en ligne: qualite catalogue, performance mobile, tunnel de paiement, politique retour, analytics et SEO technique.",
  },
];

export const trustedCompanies = [
  "Netflix",
  "Tripadvisor",
  "Box",
  "eBay",
  "Shopify",
  "Stripe",
];
