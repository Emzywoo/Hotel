"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { hotel } from "@/lib/hotel";

export function LocationMap() {
  const [loaded, setLoaded] = useState(false);
  return (
    <section className="map-section" aria-labelledby="map-title">
      <div className="map-caption">
        <div>
          <p className="eyebrow section-label">Location</p>
          <h2 id="map-title">{hotel.city}, <em>{hotel.region}.</em></h2>
          <p>{hotel.streetAddress}</p>
        </div>
        <a className="text-link" href={hotel.maps} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={16} /></a>
      </div>
      <div className="map-frame">
        {loaded ? (
          <iframe title="Google Maps showing Sants Hotel in Asaba" src={hotel.mapsEmbed} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        ) : (
          <div className="map-placeholder">
            <MapPin size={42} strokeWidth={1} aria-hidden="true" />
            <p>{hotel.name} · {hotel.city}</p>
            <button className="button button--outline" type="button" onClick={() => setLoaded(true)}>Load Google Maps <ArrowUpRight size={16} /></button>
          </div>
        )}
      </div>
    </section>
  );
}
