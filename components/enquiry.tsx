"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { hotel } from "@/lib/hotel";

const dateLabel = new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeZone: "UTC" });

function localDate() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function Enquiry() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopyStatus("");
    if (arrival < localDate() || departure <= arrival) {
      setDraft("");
      setError("Choose an arrival date from today and a departure date after arrival.");
      return;
    }

    const guests = new FormData(event.currentTarget).get("guests");
    const dates = [arrival, departure].map((date) => dateLabel.format(new Date(date)));
    setError("");
    setDraft(`Hello ${hotel.name}, could you confirm availability and rates for ${guests} ${guests === "1" ? "guest" : "guests"} in Asaba from ${dates[0]} to ${dates[1]}? Thank you.`);
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the draft text to copy it.");
    }
  }

  return (
    <section className="enquiry" id="enquire" aria-labelledby="enquiry-title">
      <p className="eyebrow section-label">Enquiry demo</p>
      <h2 id="enquiry-title">Plan a <em>stay.</em></h2>
      <p id="enquiry-description">Choose your dates to preview a stay enquiry. Your details stay in this browser and no reservation is made.</p>
      <form
        className="enquiry-form"
        onSubmit={preview}
        onChange={() => { setDraft(""); setError(""); setCopyStatus(""); }}
        aria-describedby="enquiry-description"
      >
        <div className="form-dates">
          <label>Arrival<input name="arrival" type="date" value={arrival} onChange={(event) => setArrival(event.target.value)} required /></label>
          <label>Departure<input name="departure" type="date" value={departure} min={arrival || undefined} onChange={(event) => setDeparture(event.target.value)} required /></label>
        </div>
        <label>Guests
          <select name="guests" defaultValue="2">
            {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
          </select>
        </label>
        <button className="button button--gold" type="submit">Preview enquiry <ArrowUpRight size={16} /></button>
        {error && <p className="form-error" role="alert">{error}</p>}
      </form>
      {draft && (
        <div className="enquiry-draft">
          <p className="eyebrow" role="status">Enquiry draft ready</p>
          <p>{draft}</p>
          <button type="button" className="text-link" onClick={copyDraft}>
            {copyStatus === "Copied" ? <Check size={16} /> : <Copy size={16} />} Copy draft
          </button>
          <span className="copy-status" role="status">{copyStatus}</span>
        </div>
      )}
    </section>
  );
}
