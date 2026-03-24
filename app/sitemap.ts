import type { MetadataRoute } from "next";
import { blogPosts, projects } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/services/crm",
    "/services/erp",
    "/services/ecommerce",
    "/realisations",
    "/a-propos",
    "/processus",
    "/blog",
    "/contact",
    "/legal/confidentialite",
    "/legal/conditions",
    "/legal/cookies",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${siteConfig.domain}${path}`,
      lastModified: new Date(),
      priority: path === "/" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.domain}/realisations/${project.slug}`,
      lastModified: new Date(),
      priority: 0.6,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.domain}/blog/${post.slug}`,
      lastModified: new Date(),
      priority: 0.6,
    })),
  ];
}
