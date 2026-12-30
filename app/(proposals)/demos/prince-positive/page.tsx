import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, AudioLines, Clock3, Heart, Mic2, PartyPopper, Play, Sparkles } from "lucide-react";
import { money, occasions, prince } from "./artist";
import { Updates } from "./updates";
import styles from "./site.module.css";

const icons = [Heart, PartyPopper, Sparkles, Mic2];

export default function PrincePage() {
  return <>
    <section className={styles.hero} aria-labelledby="prince-title">
      <div className={styles.wrap}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}><AudioLines size={17} aria-hidden="true" /> Live saxophone · Asaba, Nigeria</p>
          <h1 id="prince-title">Prince<span>Positive.</span></h1>
          <p className={styles.heroLine}>Live sax for the big moments.</p>
          <div className={styles.actions}>
            <a className={styles.button} href="#events">Explore packages <ArrowDown size={18} aria-hidden="true" /></a>
            <a className={styles.textLink} href="#live"><Play size={16} aria-hidden="true" /> Watch a performance</a>
          </div>
        </div>
        <figure className={styles.heroPhoto}>
          <Image src="/demos/prince-positive/stage.webp" alt="Brass saxophone under violet and amber stage lighting" fill preload sizes="(max-width: 760px) 100vw, 68vw" />
          <figcaption>Illustrative stage photograph</figcaption>
        </figure>
      </div>
    </section>
    <section id="events" className={styles.events} aria-labelledby="prince-events">
      <div className={styles.wrap}>
        <div className={styles.packagesHeading}>
          <div><p className={styles.kicker}>Performance packages</p><h2 id="prince-events">Choose your <em>live set.</em></h2></div>
          <p>Explore sample rates and checkout. Contact Prince Positive for a confirmed quote and availability.</p>
        </div>
        <div className={styles.eventGrid}>
          {occasions.map((event, index) => {
            const Icon = icons[index];
            return <article className={styles.eventCard} data-tone={event.tone} key={event.id}>
              <div className={styles.cardArt}><Icon size={33} strokeWidth={1.35} aria-hidden="true" /><AudioLines size={90} strokeWidth={.6} aria-hidden="true" /></div>
              <div className={styles.cardBody}>
                <p className={styles.kicker}>{event.category}</p>
                <h3>{event.label}</h3>
                <p>{event.description}</p>
                <span className={styles.duration}><Clock3 size={15} aria-hidden="true" /> {event.duration}</span>
                <div className={styles.cardPrice}><strong>{money(event.rate)}</strong><small>Sample rate</small></div>
                <Link className={styles.button} href={prince.path + "/book?event=" + event.id} aria-label={`Book ${event.label}`}>Book this set <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>
    <section id="live" className={styles.live} aria-labelledby="prince-live">
      <div className={styles.wrap}>
        <div><p className={styles.kicker}>Prince Positive on stage</p><h2 id="prince-live">Watch him <em>live.</em></h2></div>
        <div className={styles.media}>
          <a href={prince.performance} target="_blank" rel="noreferrer"><span className={styles.play}><Play size={21} aria-hidden="true" /></span><span><strong>Control Concert</strong><small>Watch on YouTube</small></span><ArrowUpRight aria-hidden="true" /></a>
          <a href={prince.reel} target="_blank" rel="noreferrer"><span className={styles.play}><Play size={21} aria-hidden="true" /></span><span><strong>Live in Asaba</strong><small>Watch on Instagram</small></span><ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    <Updates />
    <section className={styles.finalCall}>
      <div className={styles.wrap}>
        <div><p className={styles.kicker}>Bookings &amp; enquiries</p><h2>Have a date <em>in mind?</em></h2></div>
        <a className={styles.button} href={prince.whatsapp}>Ask on WhatsApp <ArrowUpRight size={19} aria-hidden="true" /></a>
      </div>
    </section>
  </>;
}
