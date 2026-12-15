import type { MetadataRoute } from "next";
import { SITE } from "./layout";

/**
 * Four static routes, listed explicitly. /sitemap.xml used to 404.
 *
 * The home page and the menu change most often and matter most: people search
 * for what a cafe serves far more than they search for its story.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE}/`,        lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE}/menu`,    lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE}/reserve`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/story`,   lastModified: now, changeFrequency: "yearly",  priority: 0.5 },
  ];
}
