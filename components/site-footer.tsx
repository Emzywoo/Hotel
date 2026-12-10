import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { hotel, navigation } from "@/lib/hotel";
import { Brand } from "./brand";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p className="footer-location">{hotel.city}, {hotel.region}<br />{hotel.country}</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
          <div className="footer-action">
            <Link href="/book">Book a stay <ArrowUpRight size={15} /></Link>
            <Link href="/contact#enquire">Stay enquiries <ArrowUpRight size={15} /></Link>
            <a href={hotel.maps} target="_blank" rel="noreferrer">Find Sants Hotel <ArrowUpRight size={15} /></a>
            {hotel.telephone && <a href={`tel:${hotel.telephone.replace(/\s/g, "")}`}>{hotel.telephone}</a>}
          </div>
          <a href="#main-content" className="icon-button footer-top" aria-label="Back to top"><ArrowUp size={20} /></a>
        </div>
        <div className="footer-bottom">
          <span>Sants Hotel · Asaba, Nigeria</span>
          <span>Unofficial website proposal · All imagery is illustrative</span>
        </div>
      </div>
    </footer>
  );
}
