"use client";

import { ArrowLeft, ArrowUpRight, Check, Copy, MessageCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { occasions, prince } from "../artist";
import styles from "../site.module.css";

type Draft = { event: string; date: string; place: string; time: string; notes: string };
const copyLabels = { idle: "Copy enquiry", copied: "Copied", manual: "Select and copy the message below" };

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeZone: "UTC" })
    .format(new Date(value + "T00:00:00Z"));
}

export function BookingForm({ initialEvent, minDate }: { initialEvent: string; minDate: string }) {
  const [values, setValues] = useState<Draft>({ event: initialEvent, date: "", place: "", time: "", notes: "" });
  const [review, setReview] = useState(false);
  const [copyStatus, setCopyStatus] = useState<keyof typeof copyLabels>("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const event = occasions.find((option) => option.id === values.event)?.label ?? "Other celebration";
  const setField = (field: keyof Draft, value: string) => setValues((previous) => ({ ...previous, [field]: value }));

  function showReview(nextReview: boolean) {
    setReview(nextReview);
    setCopyStatus("idle");
    requestAnimationFrame(() => heading.current?.focus());
  }

  function reviewEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (values.date < minDate || !values.place.trim() || !values.event) return;
    showReview(true);
  }

  if (review) {
    const message = [
      "Hi Prince Positive, I'd like to check your availability for a live sax performance.",
      "Event: " + event,
      "Date: " + formatDate(values.date),
      "Location: " + values.place.trim(),
      values.time ? "Preferred set time (WAT): " + values.time : "",
      values.notes.trim() ? "Event details: " + values.notes.trim() : "",
      "Could you let me know if you're available and share a quote?",
    ].filter(Boolean).join("\n");

    async function copy() {
      try {
        await navigator.clipboard.writeText(message);
        setCopyStatus("copied");
      } catch {
        setCopyStatus("manual");
      }
    }

    return <section className={styles.panel} aria-labelledby="enquiry-heading">
      <h2 id="enquiry-heading" ref={heading} tabIndex={-1}>Review your enquiry</h2>
      <dl className={styles.summary}>
        <div><dt>Occasion</dt><dd>{event}</dd></div>
        <div><dt>Date</dt><dd>{formatDate(values.date)}</dd></div>
        <div><dt>Location</dt><dd>{values.place.trim()}</dd></div>
      </dl>
      <p className={styles.note}>WhatsApp opens with your draft so you can review it again before sending. Availability and fees are confirmed by the artist.</p>
      <div className={styles.actions}>
        <a className={styles.button} href={prince.whatsapp + "?text=" + encodeURIComponent(message)}><MessageCircle size={18} aria-hidden="true" /> Open WhatsApp draft</a>
        <button className={styles.textLink} type="button" onClick={copy}>{copyStatus === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}{copyLabels[copyStatus]}</button>
      </div>
      {copyStatus === "manual" && <label>Your enquiry<textarea readOnly rows={7} value={message} onFocus={(event) => event.target.select()} /></label>}
      <button className={styles.textLink} type="button" onClick={() => showReview(false)}><ArrowLeft size={17} aria-hidden="true" /> Edit details</button>
    </section>;
  }

  return <form className={styles.panel} onSubmit={reviewEnquiry} aria-labelledby="enquiry-heading">
    <h2 id="enquiry-heading" ref={heading} tabIndex={-1}>Your event details</h2>
    <div className={styles.fields}>
      <label>Event type<select required value={values.event} onChange={(event) => setField("event", event.target.value)}>
        <option value="" disabled>Choose an occasion</option>
        {occasions.map((event) => <option key={event.id} value={event.id}>{event.label}</option>)}
        <option value="other">Other celebration</option>
      </select></label>
      <label>Event date<input type="date" required min={minDate} value={values.date} onChange={(event) => setField("date", event.target.value)} /></label>
    </div>
    <div className={styles.fields}>
      <label>City or venue<input required pattern=".*\S.*" maxLength={100} value={values.place} onChange={(event) => setField("place", event.target.value)} placeholder="e.g. Asaba, Delta State" /></label>
      <label>Preferred set time <small>Optional · WAT</small><input type="time" value={values.time} onChange={(event) => setField("time", event.target.value)} /></label>
    </div>
    <label>Tell us more <small>Optional</small><textarea maxLength={350} rows={3} value={values.notes} onChange={(event) => setField("notes", event.target.value)} placeholder="How should the sax performance fit into your event?" /></label>
    <button className={styles.button} type="submit">Review enquiry <ArrowUpRight size={18} aria-hidden="true" /></button>
    <p className={styles.note}>This independent proposal prepares your message in the browser. The form does not place a reservation.</p>
  </form>;
}
