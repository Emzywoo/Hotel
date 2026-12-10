"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type Photo } from "@/lib/hotel";

export function RoomCard({ id, name, description, photos }: { id: string; name: string; description: string; photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const photo = photos[index];

  function shift(direction: number) {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  }

  return (
    <article className="room-card" aria-label={name}>
      <div className="room-image" data-mask>
        <AnimatePresence initial={false}>
          <motion.div
            className="room-frame"
            key={photo.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.36 }}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectPosition: photo.position }} />
          </motion.div>
        </AnimatePresence>
        <span className="image-tag">Illustrative room concept</span>
      </div>
      <div className="room-card-body">
        <div>
          <h3>{name}</h3>
          <p>{description}</p>
          <Link href={`/book?room=${id}`} className="text-link room-reservation">Select {name} <ArrowUpRight size={15} /></Link>
        </div>
        <div className="room-controls" aria-label={`${name} images`}>
          <span className="sr-only" aria-live="polite">Image {index + 1} of {photos.length}</span>
          <button type="button" className="icon-button" aria-label={`Previous image for ${name}`} onClick={() => shift(-1)}><ArrowLeft size={17} /></button>
          <button type="button" className="icon-button" aria-label={`Next image for ${name}`} onClick={() => shift(1)}><ArrowRight size={17} /></button>
        </div>
      </div>
    </article>
  );
}
