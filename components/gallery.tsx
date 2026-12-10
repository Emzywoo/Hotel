"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { hotel, photos, type Photo } from "@/lib/hotel";

const gallery: Photo[] = [photos.lobby, photos.detail, photos.lounge, photos.suite];

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);

  function open(index: number, button: HTMLButtonElement) {
    opener.current = button;
    setActive(index);
    dialog.current?.showModal();
  }

  function shift(direction: number) {
    setActive((index) => index === null ? null : (index + direction + gallery.length) % gallery.length);
  }

  const selected = active === null ? null : gallery[active];
  return (
    <section className="gallery section-space" id="gallery">
      <div className="shell">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow section-label" data-stagger>Image gallery</p>
            <h2 data-stagger>Spaces &amp; <em>details.</em></h2>
          </div>
          <div className="gallery-source" data-stagger>
            <p>Illustrative photography for the website proposal.</p>
            <a href={hotel.maps} className="text-link" target="_blank" rel="noreferrer">Hotel photos on Maps <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="gallery-grid">
          {gallery.slice(0, 3).map((photo, index) => (
            <button className="gallery-item" key={photo.src} onClick={(event) => open(index, event.currentTarget)} aria-label={`Enlarge ${photo.label.toLowerCase()}`} aria-haspopup="dialog" type="button" data-mask>
              <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(max-width: 650px) 92vw, 60vw" : "(max-width: 650px) 46vw, 30vw"} style={{ objectPosition: photo.position }} />
              <span className="gallery-item-shade" />
              <span className="gallery-label">{photo.label}<span className="gallery-expand"><Expand size={15} /></span></span>
            </button>
          ))}
        </div>
        <dialog
          ref={dialog}
          className="lightbox"
          aria-labelledby="lightbox-title"
          onClose={() => { setActive(null); opener.current?.focus(); }}
          onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              shift(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          <div className="lightbox-inner">
            <div className="lightbox-top">
              <p id="lightbox-title" className="eyebrow">Illustrative gallery</p>
              <button type="button" className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close gallery"><X size={23} /></button>
            </div>
            {selected && <div className="lightbox-image"><Image key={selected.src} src={selected.src} alt={selected.alt} fill sizes="(max-width: 1000px) 94vw, 960px" quality={85} /></div>}
            <div className="lightbox-bottom">
              <span aria-live="polite">{active !== null ? `${active + 1} / ${gallery.length} · ${selected?.label}` : ""}</span>
              <div>
                <button type="button" className="icon-button" onClick={() => shift(-1)} aria-label="Previous gallery image"><ArrowLeft size={19} /></button>
                <button type="button" className="icon-button" onClick={() => shift(1)} aria-label="Next gallery image"><ArrowRight size={19} /></button>
              </div>
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
