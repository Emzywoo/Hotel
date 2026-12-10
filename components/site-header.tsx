"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/lib/hotel";
import { Brand } from "./brand";
import { MagneticLink } from "./magnetic-link";

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  return (
    <header className="site-header">
      <div className="site-header-inner shell">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="desktop-enquire"><MagneticLink href="/contact#enquire" variant="outline">Enquire</MagneticLink></div>
        <button type="button" className="icon-button menu-toggle" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <Menu size={25} strokeWidth={1.45} />
        </button>
      </div>
      <dialog className="mobile-menu" ref={menu} aria-labelledby="mobile-menu-label">
        <div className="mobile-menu-top">
          <Brand onClick={closeMenu} />
          <button className="icon-button" type="button" aria-label="Close navigation" onClick={closeMenu}><X size={26} /></button>
        </div>
        <nav aria-label="Mobile navigation">
          <p id="mobile-menu-label" className="eyebrow">Explore Sants Hotel</p>
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} onClick={closeMenu} aria-current={pathname === href ? "page" : undefined}>
              {label}<ArrowUpRight size={22} strokeWidth={1.2} />
            </Link>
          ))}
          <Link href="/contact#enquire" className="mobile-enquire" onClick={closeMenu}>Enquire<ArrowUpRight size={22} strokeWidth={1.2} /></Link>
        </nav>
        <p className="mobile-menu-location">Asaba, Delta State</p>
      </dialog>
    </header>
  );
}
