import type { Metadata } from "next";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";
import { lagosDate, occasions, prince } from "../artist";
import styles from "../site.module.css";
import { BookingForm } from "./booking-form";

export const metadata: Metadata = { title: "Booking enquiry" };

export default async function BookPage({ searchParams }: { searchParams: Promise<{ event?: string | string[] }> }) {
  const values = await searchParams;
  const initialEvent = occasions.find((event) => event.id === values.event)?.id ?? "";
  return (
    <section className={styles.booking}>
      <div className={styles.wrap}>
        <div className={styles.bookingIntro}>
          <Link className={styles.textLink} href={prince.path}><ArrowLeft size={17} aria-hidden="true" /> Back to the artist</Link>
          <p className={styles.kicker}>Performance booking</p>
          <h1>Tell me about <em>your event.</em></h1>
          <p>Prepare your date, location and occasion. Open the draft in WhatsApp to ask for availability and a quote.</p>
          <a className={styles.textLink} href={prince.whatsapp}><MessageCircle size={17} aria-hidden="true" /> Open WhatsApp directly</a>
        </div>
        <BookingForm initialEvent={initialEvent} minDate={lagosDate()} />
      </div>
    </section>
  );
}
