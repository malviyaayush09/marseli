import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Analytics } from "@vercel/analytics/next";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

/**
 * The site had one title and one description for all four routes, so Google
 * saw four pages that looked identical. Each route now sets its own in its
 * own layout.tsx -- the pages are client components and cannot export
 * metadata themselves.
 *
 * metadataBase matters more than it looks: without it the og:image resolved
 * against marseli-nine.vercel.app, an old preview domain, so every shared
 * link pulled its picture from an address that is not the cafe's.
 */
export const SITE = "https://marselicafe.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Marseli | Café & Patisserie in HSR Layout, Bengaluru",
    // Each page appends its own name: "Menu | Marseli ...".
    template: "%s | Marseli, HSR Layout",
  },
  description:
    "European café and patisserie on 24th Main Road, HSR Layout, Bengaluru. Slow sourdough, handcrafted cheese, pastries and a brew bar. Open daily 8am to 11pm.",
  applicationName: "Marseli",
  authors: [{ name: "Chef Suresh Muppala" }],
  alternates: { canonical: "/" },
  // Proves ownership of marselicafe.com to Google Search Console. Public by
  // design -- it is served in the HTML of every page.
  verification: { google: "8aGAXFMlUcwphh2L1BRfGewzVpvES8MdB8PBicN-QcA" },
  icons: { icon: "/images/logos/thumbnail.webp" },
  openGraph: {
    type: "website",
    siteName: "Marseli — Café & Patisserie",
    locale: "en_IN",
    url: SITE,
    title: "Marseli | Café & Patisserie in HSR Layout, Bengaluru",
    description:
      "Slow sourdough, handcrafted cheese, pastries and a brew bar on 24th Main Road, HSR Layout. Open daily 8am to 11pm.",
    images: [{ url: "/images/logos/thumbnail.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/logos/thumbnail.webp"],
  },
};

/**
 * What tells Google this is a cafe in HSR Layout rather than a page that
 * mentions one. It feeds the opening hours, the address and the phone number
 * into search results and the map panel.
 *
 * Every value here is one we can point at a source for. No price range and no
 * latitude/longitude: both would be invented, and a wrong address on a
 * cafe's own site is worse than an absent one -- Google cross-checks it
 * against the Business Profile, and a mismatch costs local ranking.
 */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Marseli — Café & Patisserie",
  url: SITE,
  image: `${SITE}/images/logos/thumbnail.webp`,
  description:
    "European café and patisserie in HSR Layout, Bengaluru, serving slow sourdough, handcrafted cheese, pastries and speciality coffee.",
  telephone: "+917090779933",
  email: "hsrmarseli@breadandbeanstudio.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "24th Main Road, 1st Sector, HSR Layout",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560102",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "08:00",
      closes: "23:00",
    },
  ],
  servesCuisine: ["European", "Bakery", "Coffee"],
  hasMenu: `${SITE}/menu`,
  sameAs: [
    "https://www.instagram.com/marselicafe",
    "https://facebook.com/marselicafe",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body suppressHydrationWarning>
        <AppProvider>
          {children}
        </AppProvider>
        {/*
          There was no analytics of any kind on this site -- no GA4, no Tag
          Manager, nothing -- so there was no way to tell whether any SEO work
          changed anything. Vercel's own, because it needs no account, no
          cookie banner and no third-party script.

          It stays inert until Web Analytics is switched on in the project's
          Vercel dashboard.
        */}
        <Analytics />
      </body>
    </html>
  );
}
