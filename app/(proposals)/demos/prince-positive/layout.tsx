import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { prince } from "./artist";
import styles from "./site.module.css";

const description = "Prince Positive, recording and performing saxophonist in Asaba. Explore performance packages, watch live clips and try the booking checkout.";
const shareImage = prince.shareImage;

export const metadata: Metadata = {
  title: { default: "Prince Positive · Live Sax in Asaba", template: "%s · Prince Positive" },
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title: "Prince Positive · Live Sax in Asaba",
    description,
    url: prince.url,
    locale: "en_NG",
    type: "website",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "Prince Positive, live sax in Asaba. Independent website proposal." }],
  },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export default function PrinceLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.site}>
      <a className={styles.skip} href="#prince-main">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Link className={styles.wordmark} href={prince.path}>Prince<span>Positive</span></Link>
          <nav aria-label="Main navigation">
            <Link href={prince.path + "#live"}>Watch</Link>
            <Link href={prince.path + "#events"}>Packages</Link>
            <Link href={prince.path + "/admin"}>Artist Studio</Link>
            <Link className={styles.navBook} href={prince.path + "/book"}>Book a set <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </nav>
        </div>
      </header>
      <main id="prince-main" tabIndex={-1}>{children}</main>
      <footer className={styles.footer}><div className={styles.wrap}>
        <div><Link className={styles.wordmark} href={prince.path}>Prince<span>Positive</span></Link><p>Live saxophone · Asaba, Delta State</p></div>
        <div><a href={prince.whatsapp}><MessageCircle size={16} aria-hidden="true" /> WhatsApp booking contact</a><p>Independent website proposal by GLN Enterprise.</p></div>
      </div></footer>
    </div>
  );
}
