import type { MetadataRoute } from "next";
import { SEO_PAGES } from "@/content/seo-pages";
import { DRESSING_DAR_BOUAZZA } from "@/content/dressing-dar-bouazza";

const SITE = "https://www.hismarmenuiserie.ma";

// Pages indexables (les doublons /accueil-v1 et /accueil-v2 sont exclus)
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/realisations`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}${DRESSING_DAR_BOUAZZA.href}`, changeFrequency: "monthly", priority: 0.7 },
    ...SEO_PAGES.map((p) => ({
      url: `${SITE}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.slug === "menuiserie-bois-casablanca" ? 0.9 : p.kind === "theme" ? 0.8 : 0.7,
    })),
  ];
}
