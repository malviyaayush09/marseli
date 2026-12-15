import type { Metadata } from "next";

/**
 * reserve/page.tsx is a client component, so it cannot export metadata itself.
 * This layout exists only to give the route its own title, description and
 * canonical URL -- without it the page inherits the site-wide ones and looks
 * to Google like a duplicate of the home page.
 */
export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Book a table at Marseli on 24th Main Road, HSR Layout, Bengaluru. Open daily 8am to 11pm. For parties over eight, call +91 70907 79933.",
  alternates: { canonical: "/reserve" },
  openGraph: {
    title: "Reserve a Table | Marseli, HSR Layout",
    description:
      "Book a table at Marseli on 24th Main Road, HSR Layout, Bengaluru. Open daily 8am to 11pm. For parties over eight, call +91 70907 79933.",
    url: "/reserve",
  },
};

export default function ReserveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
