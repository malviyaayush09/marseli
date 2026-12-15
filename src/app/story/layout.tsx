import type { Metadata } from "next";

/**
 * story/page.tsx is a client component, so it cannot export metadata itself.
 * This layout exists only to give the route its own title, description and
 * canonical URL -- without it the page inherits the site-wide ones and looks
 * to Google like a duplicate of the home page.
 */
export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Marseli began, and the people behind the sourdough, the cheese and the coffee on 24th Main Road, HSR Layout, Bengaluru.",
  alternates: { canonical: "/story" },
  openGraph: {
    title: "Our Story | Marseli, HSR Layout",
    description:
      "How Marseli began, and the people behind the sourdough, the cheese and the coffee on 24th Main Road, HSR Layout, Bengaluru.",
    url: "/story",
  },
};

export default function StoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
