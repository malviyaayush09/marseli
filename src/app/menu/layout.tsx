import type { Metadata } from "next";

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

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
