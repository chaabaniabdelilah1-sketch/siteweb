/** Types partagés pour le contenu marketing (scalable : CMS, MDX, etc.) */

export type ServiceSlug = "crm" | "erp" | "ecommerce";

export type PortfolioProject = {
  slug: string;
  title: string;
  /** Filtre type : CRM | ERP | E-commerce */
  type: string;
  /** Filtre secteur */
  sector: string;
  result: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  coverImage: string;
  coverImageAlt: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  /** ISO date YYYY-MM-DD */
  publishedAt: string;
};
