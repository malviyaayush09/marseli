import type { Metadata } from "next";
import menu from "@/data/menu.json";
import { SITE } from "../layout";

/**
 * menu/page.tsx is a client component, so it cannot export metadata itself.
 * This layout exists only to give the route its own title, description and
 * canonical URL -- without it the page inherits the site-wide ones and looks
 * to Google like a duplicate of the home page.
 */
export const metadata: Metadata = {
  title: "Menu",
  description:
    "Sourdough loaves, handcrafted cheese, patisserie and the brew bar at Marseli, HSR Layout. Breakfast served daily from 8am to 12pm.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Menu | Marseli, HSR Layout",
    description:
      "Sourdough loaves, handcrafted cheese, patisserie and the brew bar at Marseli, HSR Layout. Breakfast served daily from 8am to 12pm.",
    url: "/menu",
  },
};

type Item = {
  name: string;
  description?: string;
  price: number | Record<string, number>;
  tags?: string[];
};
type Group = { category: string; subtitle?: string; items: Item[] };

/**
 * Menu structured data, built from the same menu.json the page renders.
 *
 * Google can show individual dishes and their prices in a result for a
 * restaurant. Almost nothing else on this list is visible to a customer
 * before they click; this is.
 *
 * Generated rather than hand-written so it cannot drift: change a price in
 * menu.json and the schema changes with it. A schema that disagrees with the
 * page is worse than none, because Google treats the mismatch as a reason to
 * distrust the markup.
 *
 * Descriptions are left out on purpose. With all 199 of them this block runs
 * past 60 KB on a page we also want to be fast, and the name and the price
 * are what a search result shows.
 */
function offersFor(price: Item["price"]) {
  if (typeof price === "number") {
    return { "@type": "Offer", price: String(price), priceCurrency: "INR" };
  }
  // Variants — a half portion and a full one, say — become one Offer each.
  return Object.entries(price).map(([label, amount]) => ({
    "@type": "Offer",
    name: label,
    price: String(amount),
    priceCurrency: "INR",
  }));
}

const MENU_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Marseli — Café & Patisserie menu",
  url: `${SITE}/menu`,
  inLanguage: "en-IN",
  hasMenuSection: Object.values(menu as Record<string, Group[]>)
    .flat()
    .map((group) => ({
      "@type": "MenuSection",
      name: group.category,
      ...(group.subtitle ? { description: group.subtitle } : {}),
      hasMenuItem: group.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        offers: offersFor(item.price),
      })),
    })),
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(MENU_SCHEMA) }}
      />
      {children}
    </>
  );
}
