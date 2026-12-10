import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hotel, photos, type Photo } from "@/lib/hotel";
import { MagneticLink } from "./magnetic-link";

export function PageHeading({ label, title, emphasis, description }: {
  label: string;
  title: string;
  emphasis: string;
  description: string;
}) {
  return (
    <section className="inner-heading">
      <div className="shell">
        <p className="eyebrow section-label">{label}</p>
        <h1>{title} <em>{emphasis}</em></h1>
        <p className="inner-description">{description}</p>
      </div>
    </section>
  );
}

export function EditorialImage({ photo }: { photo: Photo }) {
  return (
    <figure className="editorial-image">
      <div className="editorial-frame" data-mask>
        <div className="editorial-layer" data-parallax>
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 48vw" style={{ objectPosition: photo.position }} />
        </div>
      </div>
      <figcaption>{photo.label}<span>Illustrative image</span></figcaption>
    </figure>
  );
}

export function Introduction() {
  return (
    <section className="intro section-space" id="about">
      <div className="shell split">
        <div className="intro-copy" data-reveal>
          <p className="eyebrow section-label" data-stagger>A welcome to Asaba</p>
          <h2 data-stagger>Make yourself <em>at home.</em></h2>
          <p data-stagger>A first look at a proposed online home for {hotel.name} in Asaba. Explore the accommodation concepts and see how a stay enquiry could work.</p>
          <Link href="/about" className="text-link" data-stagger>About Sants <ArrowUpRight size={16} /></Link>
        </div>
        <EditorialImage photo={photos.lounge} />
      </div>
    </section>
  );
}

export function StayInvitation() {
  return (
    <section className="invitation">
      <div className="shell invitation-inner" data-reveal>
        <div>
          <p className="eyebrow section-label">Stay enquiries</p>
          <h2>Planning a visit <em>to Asaba?</em></h2>
        </div>
        <MagneticLink href="/contact#enquire">Try the enquiry form</MagneticLink>
      </div>
    </section>
  );
}

export function Facilities() {
  return (
    <section className="facilities" id="facilities">
      <div className="shell facilities-inner" data-reveal>
        <p className="eyebrow section-label">Hotel facilities</p>
        <div>
          <h2>{hotel.facilities.length ? "Facilities" : "Facilities to be confirmed"}</h2>
          {hotel.facilities.length
            ? <ul>{hotel.facilities.map((facility) => <li key={facility}>{facility}</li>)}</ul>
            : <p>Facility and amenity details are awaiting confirmation from hotel management.</p>}
        </div>
      </div>
    </section>
  );
}
