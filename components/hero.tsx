"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { photos, type Photo } from "@/lib/hotel";
import { MagneticLink } from "./magnetic-link";

const slides: Photo[] = [photos.lobby, photos.lounge, photos.suite];
const number = (index: number) => String(index + 1).padStart(2, "0");

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  function advance(direction: number) {
    setSlide((current) => (current + direction + slides.length) % slides.length);
  }

  useEffect(() => {
    if (!playing || paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [playing, paused, reducedMotion]);

  const current = slides[slide];

  return (
    <section className="hero" aria-label="Sants Hotel introduction">
      <div className="hero-visual" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={current.src}
            className="hero-frame"
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={current.src} alt="" fill preload={slide === 0} sizes="100vw" quality={85} style={{ objectPosition: current.position }} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="shell hero-shell">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> Asaba · Delta State · Nigeria</p>
          <h1><span><span>A quieter</span></span><span><em>kind of stay.</em></span></h1>
          <p className="hero-description">Sants Hotel, Asaba.</p>
          <div className="hero-action"><MagneticLink href="/rooms">Explore rooms</MagneticLink></div>
        </div>
        <div className="hero-bottom">
          <Link href="#about" className="hero-scroll" aria-label="Discover Sants"><span className="icon-button"><ArrowDown size={16} strokeWidth={1.5} /></span><span>Discover Sants</span></Link>
          <span className="hero-caption">Unofficial proposal · Illustrative imagery</span>
          <div
            className="hero-controls"
            aria-label="Hero slideshow"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <p className="hero-index" aria-live={playing ? "off" : "polite"}><span className="sr-only">{current.label}, slide </span>{number(slide)} <span className="hero-index-divider" /> <span className="hero-total">{number(slides.length - 1)}</span></p>
            <button className="icon-button" type="button" onClick={() => advance(-1)} aria-label="Previous hero image"><ArrowLeft size={17} strokeWidth={1.5} /></button>
            <button className="icon-button" type="button" onClick={() => advance(1)} aria-label="Next hero image"><ArrowRight size={17} strokeWidth={1.5} /></button>
            <button className="icon-button playback-button" type="button" aria-label={playing ? "Pause hero slideshow" : "Play hero slideshow"} onClick={() => setPlaying(!playing)}>
              {playing ? <Pause size={13} /> : <Play size={13} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
