import type { MetadataRoute } from "next";
import { SITE } from "./layout";

/**
 * There was no robots.txt at all -- the URL returned the 404 page. This also
 * tells crawlers where the sitemap is, which is how new pages get found
 * without waiting to be stumbled upon.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
