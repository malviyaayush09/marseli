import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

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

export const metadata: Metadata = {
  title: "Marseli | Café Patisserie",
  description: "Experience slow sourdoughs, handcrafted cheese, delicate pastries, and exceptional brew bar selections inspired by European cafe culture.",
  keywords: ["Marseli", "Cafe", "Patisserie", "Sourdough", "Coffee", "Bakery", "European Cafe"],
  authors: [{ name: "Chef Suresh Muppala" }],
  icons: {
    icon: "/images/logos/thumbnail.webp",
  },
  openGraph: {
    images: [
      {
        url: "/images/logos/thumbnail.webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/logos/thumbnail.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body suppressHydrationWarning>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
