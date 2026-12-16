import type { MetadataRoute } from "next";
import { SEO_PAGES } from "@/content/seo-pages";

const SITE = "https://www.hismarmenuiserie.ma";

// Pages indexables (les doublons /accueil-v1 et /accueil-v2 sont exclus)
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/portes-entree`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/portes-interieures`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/placards`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/cuisines`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...SEO_PAGES.map((p) => ({
      url: `${SITE}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.slug === "menuiserie-bois-casablanca" ? 0.9 : p.kind === "theme" ? 0.8 : 0.7,
    })),
  ];
}
