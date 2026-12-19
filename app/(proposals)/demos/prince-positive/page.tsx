import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";
import { occasions, prince } from "./artist";
import styles from "./site.module.css";

export default function PrincePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="prince-title">
        <div className={styles.wrap}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Recording &amp; performing saxophonist · Asaba</p>
            <h1 id="prince-title">PRINCE <span>POSITIVE</span></h1>
            <p className={styles.heroLine}>For the moments <em>worth hearing.</em></p>
            <div className={styles.actions}>
              <Link className={styles.button} href={prince.path + "/book"}>Check your date <ArrowUpRight size={19} aria-hidden="true" /></Link>
              <a className={styles.textLink} href="#live"><Play size={16} aria-hidden="true" /> Watch live</a>
            </div>
          </div>
          <figure className={styles.heroPhoto}>
            <Image src="/demos/prince-positive/hero.webp" alt="Illustrative close-up of a brass saxophone on a red-lit stage" fill preload sizes="(max-width: 760px) 100vw, 58vw" />
            <figcaption>Illustrative stage photograph</figcaption>
          </figure>
        </div>
      </section>
      <section id="live" className={styles.live} aria-labelledby="prince-live">
        <div className={styles.wrap}>
          <div><p className={styles.kicker}>Performance footage</p><h2 id="prince-live">Hear him <em>live.</em></h2></div>
          <div className={styles.media}>
            <a href={prince.performance}><span className={styles.play}><Play size={21} aria-hidden="true" /></span><span><strong>Control Concert</strong><small>Performance on YouTube</small></span><ArrowUpRight aria-hidden="true" /></a>
            <a href={prince.reel}><span className={styles.play}><Play size={21} aria-hidden="true" /></span><span><strong>Live in Asaba</strong><small>Performance clip on Instagram</small></span><ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <section id="events" className={styles.events} aria-labelledby="prince-events">
        <div className={styles.wrap}>
          <div className={styles.sectionHeading}><p className={styles.kicker}>Event bookings</p><h2 id="prince-events">Set the <em>tone.</em></h2></div>
          <div className={styles.eventGrid}>
            {occasions.map((event) => <Link className={styles.eventCard} key={event.id} href={prince.path + "/book?event=" + event.id}><ArrowDownRight size={23} aria-hidden="true" /><h3>{event.label}</h3><p>{event.description}</p></Link>)}
          </div>
        </div>
      </section>
      <section className={styles.finalCall}>
        <div className={styles.wrap}>
          <div><p className={styles.kicker}>Bookings &amp; enquiries</p><h2>Have a date <em>in mind?</em></h2></div>
          <Link className={styles.button} href={prince.path + "/book"}>Plan your event <ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
