"use client";

import { ArrowLeft, ArrowRight, Check, CreditCard, Download, Landmark, LoaderCircle, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatEventDate, money, occasions, prince, type Occasion } from "../artist";
import { updateStudio, type Order } from "../studio-store";
import styles from "../site.module.css";

const stages = ["Event details", "Checkout", "Receipt"] as const;

export function BookingForm({ initialEvent, minDate }: { initialEvent: Occasion["id"]; minDate: string }) {
  const [eventId, setEventId] = useState(initialEvent);
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState({ name: "", eventDate: "", city: "", notes: "" });
  const [method, setMethod] = useState<Order["method"]>("Card");
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const timer = useRef<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const option = occasions.find(item => item.id === eventId) ?? occasions[0];

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  function showStep(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!details.name.trim() || !details.city.trim() || details.eventDate < minDate) {
      setError("Enter a name, a venue or city, and a date from today onward.");
      return;
    }
    setError("");
    showStep(1);
  }

  function complete(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (timer.current !== null || order) return;
    setBusy(true);
    setError("");
    timer.current = window.setTimeout(() => {
      const receipt: Order = {
        reference: "PP-" + window.crypto.randomUUID().slice(0, 8).toUpperCase(),
        packageId: option.id,
        eventDate: details.eventDate,
        city: details.city.trim(),
        name: details.name.trim(),
        notes: details.notes.trim(),
        method,
        total: option.rate,
        status: "New",
      };
      try {
        updateStudio(data => ({ ...data, orders: [receipt, ...data.orders] }));
      } catch {
        setError("This browser’s storage is full. The sample order was not saved.");
        setBusy(false);
        timer.current = null;
        return;
      }
      setOrder(receipt);
      setBusy(false);
      timer.current = null;
      showStep(2);
    }, 850);
  }

  function download(receipt: Order) {
    const lines = [
      "PRINCE POSITIVE · SAMPLE CHECKOUT RECEIPT",
      receipt.reference,
      option.label + " · " + money(receipt.total),
      "Event date: " + formatEventDate(receipt.eventDate),
      "Payment method: " + receipt.method + " (simulated)",
      "No money was collected. Artist availability is unconfirmed.",
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = receipt.reference + "-receipt.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const whatsapp = details.eventDate && details.city.trim() ? prince.whatsapp + "?text=" + encodeURIComponent(
    `Hi Prince Positive, are you available for a live sax performance?\nSet: ${option.label}\nDate: ${formatEventDate(details.eventDate)}\nVenue or city: ${details.city.trim()}${details.notes.trim() ? "\nDetails: " + details.notes.trim() : ""}`,
  ) : prince.whatsapp;

  return <div className={styles.checkoutShell}>
    <ol className={styles.stepper} aria-label="Booking progress">{stages.map((stage, index) => <li key={stage} aria-current={index === step ? "step" : undefined}><span>{index < step ? <Check size={15} /> : index + 1}</span>{stage}</li>)}</ol>
    {order ? <section className={styles.panel}>
      <span className={styles.successMark}><Check size={26} aria-hidden="true" /></span>
      <h2 ref={heading} tabIndex={-1}>Checkout complete</h2>
      <p>{option.label} · {money(order.total)}</p>
      <p className={styles.reference}>{order.reference}</p>
      <p className={styles.note}>This sample order is in the Artist Studio. No money was collected and the artist hasn’t confirmed your date.</p>
      <div className={styles.actions}><button className={styles.button} type="button" onClick={() => download(order)}><Download size={17} /> Download sample receipt</button><a className={styles.textLink} href={whatsapp}><MessageCircle size={18} /> Ask about this date</a></div>
    </section> : step === 1 ? <form onSubmit={complete} className={styles.panel} aria-busy={busy}>
      <h2 ref={heading} tabIndex={-1}>Review your order</h2>
      <dl className={styles.summary}>
        <div><dt>Package</dt><dd>{option.label}</dd></div>
        <div><dt>Date</dt><dd>{formatEventDate(details.eventDate)}</dd></div>
        <div><dt>Location</dt><dd>{details.city}</dd></div>
        <div><dt>Sample total</dt><dd>{money(option.rate)}</dd></div>
      </dl>
      <fieldset className={styles.methods} disabled={busy}><legend>Payment method</legend>
        {(["Card", "Bank transfer"] as const).map(item => {
          const Icon = item === "Card" ? CreditCard : Landmark;
          return <label key={item}><input type="radio" name="payment" checked={method === item} onChange={() => setMethod(item)} /><Icon size={19} aria-hidden="true" /> {item}</label>;
        })}
      </fieldset>
      {error && <p role="alert" className={styles.notice}>{error}</p>}
      <p className={styles.notice}>Test checkout. No real card details or bank transfer required.</p>
      <div className={styles.actions}>
        <button className={styles.button} type="submit" disabled={busy}>{busy ? <LoaderCircle className={styles.spinner} size={17} /> : <ArrowRight size={17} />} {busy ? "Processing sample payment…" : "Complete test payment"}</button>
        <button className={styles.textLink} type="button" disabled={busy} onClick={() => showStep(0)}><ArrowLeft size={17} /> Edit event details</button>
      </div>
    </form> : <form className={styles.panel} onSubmit={review}>
      <h2 ref={heading} tabIndex={-1}>Your event details</h2>
      <label>Performance package<select value={eventId} onChange={event => setEventId(event.target.value as Occasion["id"])}>
        {occasions.map(item => <option key={item.id} value={item.id}>{item.label} · {money(item.rate)}</option>)}
      </select></label>
      <div className={styles.fields}>
        <label>Name<input value={details.name} onChange={event => setDetails({ ...details, name: event.target.value })} required maxLength={64} placeholder="Use a sample name" /></label>
        <label>Event date<input type="date" value={details.eventDate} onChange={event => setDetails({ ...details, eventDate: event.target.value })} required min={minDate} /></label>
      </div>
      <label>Venue or city<input value={details.city} onChange={event => setDetails({ ...details, city: event.target.value })} required maxLength={100} placeholder="e.g. Asaba, Delta State" /></label>
      <label>Event notes <small>Optional</small><textarea rows={3} maxLength={350} value={details.notes} onChange={event => setDetails({ ...details, notes: event.target.value })} placeholder="Occasion, preferred set time and anything else we should know" /></label>
      {error && <p role="alert" className={styles.notice}>{error}</p>}
      <div className={styles.total}><span>Sample package total</span><strong>{money(option.rate)}</strong></div>
      <div className={styles.actions}><button className={styles.button} type="submit">Continue to checkout <ArrowRight size={17} /></button><a className={styles.textLink} href={whatsapp}><MessageCircle size={18} /> Ask for a real quote</a></div>
    </form>}
  </div>;
}
