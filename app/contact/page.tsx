import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/editorial";
import { Enquiry } from "@/components/enquiry";
import { LocationMap } from "@/components/location-map";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Contact and enquiries",
  description: "Find Sants Hotel in Asaba, call the listed hotel number or try the stay enquiry demonstration.",
};

export default function ContactPage() {
  const channels = [
    { label: "Telephone", Icon: Phone, value: hotel.telephone, href: hotel.telephone && `tel:${hotel.telephone.replace(/\s/g, "")}` },
    { label: "WhatsApp", Icon: MessageCircle, value: hotel.whatsapp, href: hotel.whatsapp && `https://wa.me/${hotel.whatsapp.replace(/\D/g, "")}` },
  ];

  return (
    <>
      <PageHeading
        label="Contact and enquiries"
        title="Your visit"
        emphasis="to Asaba."
        description="Find Sants Hotel, call the listed hotel number or try the stay enquiry form."
      />
      <div className="contact section-space">
        <div className="shell">
          <div className="contact-grid">
            <section className="contact-details" aria-labelledby="contact-details-title">
              <p className="eyebrow section-label">Hotel information</p>
              <h2 id="contact-details-title">Sants <em>Hotel.</em></h2>
              <ul>
                <li><MapPin size={21} strokeWidth={1.4} /><div><strong>Location</strong><p>{hotel.streetAddress}</p></div></li>
                {channels.map(({ label, Icon, value, href }) => (
                  <li key={label}>
                    <Icon size={21} strokeWidth={1.4} />
                    <div>
                      <strong>{label}</strong>
                      {href ? <a className="text-link" href={href}>{value} <ArrowUpRight size={14} /></a> : <p>Awaiting a confirmed WhatsApp contact.</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/book" className="text-link">Try the booking demo <ArrowUpRight size={16} /></Link>
            </section>
            <Enquiry />
          </div>
          <LocationMap />
        </div>
      </div>
    </>
  );
}
