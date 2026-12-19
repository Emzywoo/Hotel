import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = "https://hotel-iota-tawny.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Sants Hotel, Asaba | Website Proposal", template: "%s | Sants Hotel, Asaba" },
  description: "An independent website proposal for Sants Hotel in Asaba, Delta State, Nigeria.",
  openGraph: {
    title: "Sants Hotel, Asaba",
    siteName: "Sants Hotel, Asaba",
    description: "Explore the room concepts, location and sample booking flow for Sants Hotel.",
    type: "website",
    locale: "en_NG",
    images: [{
      url: "/opengraph-image.jpg?opengraph-image.07js2xvlx6gcz.jpg",
      type: "image/jpeg", width: 1200, height: 630,
      alt: "Sants Hotel, Asaba. Independent website proposal with an illustrative hotel lobby.",
    }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false },
  icons: { icon: { url: "/icon.svg?icon.3sgysgqz38xb-.svg", type: "image/svg+xml", sizes: "any" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>
        <Link className="skip-link" href="#main-content">Skip to content</Link>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
