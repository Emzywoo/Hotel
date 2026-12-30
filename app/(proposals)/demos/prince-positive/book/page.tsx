import type { Metadata } from "next";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";
import { lagosDate, occasions, prince } from "../artist";
import styles from "../site.module.css";
import { BookingForm } from "./booking-form";

export const metadata: Metadata = { title: "Book a performance" };

export default async function BookPage({ searchParams }: { searchParams: Promise<{ event?: string | string[] }> }) {
  const values = await searchParams;
  const initialEvent = occasions.find((event) => event.id === values.event)?.id ?? occasions[0].id;
  return (
    <section className={styles.booking}>
      <div className={styles.wrap}>
        <div className={styles.bookingIntro}>
          <Link className={styles.textLink} href={prince.path}><ArrowLeft size={17} aria-hidden="true" /> Back to the artist</Link>
          <p className={styles.kicker}>Performance booking</p>
          <h1>Book your <em>live set.</em></h1>
          <p>Choose a package and try the checkout. For a real booking, ask Prince Positive to confirm the date and quote on WhatsApp.</p>
          <a className={styles.textLink} href={prince.whatsapp}><MessageCircle size={17} aria-hidden="true" /> WhatsApp Prince Positive</a>
        </div>
        <BookingForm initialEvent={initialEvent} minDate={lagosDate()} />
      </div>
    </section>
  );
}
