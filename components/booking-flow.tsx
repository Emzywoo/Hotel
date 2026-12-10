"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CreditCard, Landmark, LockKeyhole, ShieldCheck } from "lucide-react";
import { countNights, demoQuote, formatNaira, formatStayDate, getRoomConcept, hotelDate, paymentMethods, type PaymentMethod } from "@/lib/booking-demo";
import { roomConcepts } from "@/lib/hotel";

const steps = ["Stay", "Guest", "Checkout", "Receipt"];
const titles = ["Choose your stay", "Guest details", "Payment details", "Sample receipt"];
const paymentOptions = [
  { id: "card", icon: CreditCard },
  { id: "bank_transfer", icon: Landmark },
] as const;

export function BookingFlow({ initialRoom, hostedCheckout }: { initialRoom: string; hostedCheckout: boolean }) {
  const [step, setStep] = useState(0);
  const [roomId, setRoomId] = useState(initialRoom);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [redirecting, setRedirecting] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const result = useRef<HTMLParagraphElement>(null);
  const room = getRoomConcept(roomId);
  const nights = countNights(arrival, departure);
  const quote = demoQuote(roomId, nights);
  const total = quote ? formatNaira(quote.total) : null;
  const nightly = formatNaira(room.demoNightlyKobo);

  useEffect(() => {
    if (step > 0) heading.current?.focus();
  }, [step]);

  useEffect(() => {
    if (error) result.current?.focus();
  }, [error]);

  function goTo(nextStep: number) {
    setError("");
    setStep(nextStep);
    if (nextStep === 0) requestAnimationFrame(() => heading.current?.focus());
  }

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 0 && (arrival < hotelDate() || nights < 1)) {
      setError("Choose a check-in date from today and a check-out date after check-in.");
      return;
    }
    if (step === 1 && !guestName.trim()) {
      setError("Enter a sample guest name.");
      return;
    }
    goTo(step + 1);
  }

  function simulatePayment() {
    const id = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, "0").toUpperCase();
    setReference(`SANTS-DEMO-${id}`);
    goTo(3);
  }

  async function openHostedCheckout() {
    setError("");
    setRedirecting(true);
    try {
      const response = await fetch("/api/booking-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ room: roomId, arrival, departure, method }),
      });
      const { url } = await response.json() as { url?: string };
      if (!response.ok || !url) throw new Error();
      window.location.assign(url);
    } catch {
      setError("The test checkout is unavailable. Try again or use the simulated payment.");
      setRedirecting(false);
    }
  }

  function startOver() {
    setRoomId(initialRoom);
    setArrival("");
    setDeparture("");
    setGuests("2");
    setGuestName("");
    setEmail("");
    setMethod("card");
    setReference("");
    goTo(0);
  }

  return (
    <section className="booking section-space" aria-label="Reservation walkthrough">
      <div className="shell booking-grid">
        <div className="booking-panel">
          <ol className="booking-progress" aria-label="Reservation progress">
            {steps.map((label, index) => (
              <li key={label} aria-current={step === index ? "step" : undefined} data-complete={index < step}>
                <span aria-hidden="true">{index < step ? <Check size={14} /> : index + 1}</span>{label}
              </li>
            ))}
          </ol>

          <h2 ref={heading} tabIndex={-1}>{titles[step]}</h2>
          {step === 0 && (
            <form className="booking-form" onSubmit={next} onChange={() => setError("")}>
              <label>Room concept
                <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
                  {roomConcepts.map((concept) => <option value={concept.id} key={concept.id}>{concept.name}</option>)}
                </select>
              </label>
              <div className="form-dates">
                <label>Check-in<input type="date" value={arrival} onChange={(event) => setArrival(event.target.value)} required /></label>
                <label>Check-out<input type="date" value={departure} onChange={(event) => setDeparture(event.target.value)} required /></label>
              </div>
              <label>Guests
                <select value={guests} onChange={(event) => setGuests(event.target.value)}>
                  {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
                </select>
              </label>
              <div className="booking-actions">
                <button type="button" className="text-link" onClick={() => { setArrival(hotelDate(7)); setDeparture(hotelDate(9)); setError(""); }}>Use sample dates</button>
                <button type="submit" className="button button--gold">Continue <ArrowRight size={16} /></button>
              </div>
            </form>
          )}

          {step === 1 && (
            <form className="booking-form" onSubmit={next} onChange={() => setError("")}>
              <p>Use sample details for this walkthrough. These fields stay in this tab and no email is sent.</p>
              <label>Guest name<input type="text" value={guestName} onChange={(event) => setGuestName(event.target.value)} maxLength={100} autoComplete="off" required /></label>
              <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} autoComplete="off" required /></label>
              <button type="button" className="text-link" onClick={() => { setGuestName("Adaeze Okafor"); setEmail("adaeze.okafor@example.com"); setError(""); }}>Use sample guest</button>
              <div className="booking-actions">
                <button type="button" className="text-link" onClick={() => goTo(0)}><ArrowLeft size={16} /> Back</button>
                <button type="submit" className="button button--gold">Review stay <ArrowRight size={16} /></button>
              </div>
            </form>
          )}

          {step === 2 && total && (
            <div className="booking-form">
              <div className="checkout-guest">
                <div>
                  <p className="eyebrow">Reservation guest</p>
                  <strong>{guestName.trim()}</strong>
                  <p>{email}</p>
                </div>
                <button type="button" className="text-link" disabled={redirecting} onClick={() => goTo(1)}>Edit guest</button>
              </div>

              <fieldset className="payment-options" disabled={redirecting}>
                <legend>Payment method</legend>
                {paymentOptions.map(({ id, icon: Icon }) => (
                  <label className="payment-option" key={id}>
                    <input type="radio" name="payment-method" value={id} checked={method === id} onChange={() => setMethod(id)} />
                    <span className="payment-option-icon"><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
                    <span className="payment-option-copy">
                      <strong>{paymentMethods[id].label}</strong>
                      <span>{paymentMethods[id].detail}</span>
                    </span>
                  </label>
                ))}
              </fieldset>

              <div className="checkout-details">
                {method === "card"
                  ? <><CreditCard size={17} aria-hidden="true" /><span>Demo card <span aria-hidden="true">····</span> 4081</span></>
                  : <><Landmark size={17} aria-hidden="true" /><span>Bank transfer preview. No bank details are required.</span></>}
              </div>
              <div className="checkout-mobile-total">
                <span>{nightly} × {nights} {nights === 1 ? "night" : "nights"}</span><strong>{total}</strong>
              </div>
              <button type="button" className="button button--gold checkout-pay" disabled={redirecting} onClick={simulatePayment}>
                Pay {total} <span className="checkout-pay-mode">Demo</span><ArrowRight size={18} aria-hidden="true" />
              </button>
              <p className="checkout-disclosure"><LockKeyhole size={15} aria-hidden="true" /> Preview only. No charge or room hold.</p>
              {hostedCheckout && <button type="button" disabled={redirecting} className="text-link" onClick={openHostedCheckout}>{redirecting ? "Opening test checkout…" : "Try Paystack test checkout"} <ArrowUpRight size={16} /></button>}
            </div>
          )}

          {step === 3 && total && (
            <div className="booking-form booking-receipt">
              <div className="booking-payment-note">
                <ShieldCheck size={24} strokeWidth={1.45} aria-hidden="true" />
                <div>
                  <strong>Demo payment complete</strong>
                  <p>No charge was made and no room was reserved.</p>
                </div>
              </div>
              <dl className="booking-review">
                <div><dt>Reference</dt><dd>{reference}</dd></div>
                <div><dt>Guest</dt><dd>{guestName.trim()}</dd></div>
                <div><dt>Stay dates</dt><dd>{formatStayDate(arrival)} – {formatStayDate(departure)}</dd></div>
                <div><dt>Payment method</dt><dd>{paymentMethods[method].label}</dd></div>
                <div><dt>{room.name} · {nights} {nights === 1 ? "night" : "nights"}</dt><dd>{total}</dd></div>
                <div><dt>Amount charged</dt><dd>{formatNaira(0)}</dd></div>
              </dl>
              <div className="booking-actions">
                <button type="button" className="text-link" onClick={startOver}>Start again</button>
                <Link className="button button--gold" href="/contact">Contact the hotel <ArrowUpRight size={16} /></Link>
              </div>
            </div>
          )}

          {error && <p ref={result} tabIndex={-1} className="form-error booking-error" role="alert">{error}</p>}
        </div>

        <aside className="booking-summary" aria-labelledby="booking-summary-title">
          <div className="booking-photo">
            <Image src={room.photos[0].src} alt={room.photos[0].alt} fill sizes="(max-width: 760px) 90vw, 36vw" />
            <span className="image-tag">Illustrative room concept</span>
          </div>
          <div className="booking-summary-inner">
            <p className="eyebrow section-label">Stay summary</p>
            <div className="booking-summary-heading">
              <h3 id="booking-summary-title">{room.name}</h3>
              {(step === 1 || step === 2) && (
                <button className="text-link" type="button" disabled={redirecting} onClick={() => goTo(0)}>Edit stay</button>
              )}
            </div>
            <dl>
              <div><dt>Check-in</dt><dd>{formatStayDate(arrival)}</dd></div>
              <div><dt>Check-out</dt><dd>{formatStayDate(departure)}</dd></div>
              <div><dt>Guests</dt><dd>{guests}</dd></div>
              <div><dt>{quote ? `${nightly} × ${nights} ${nights === 1 ? "night" : "nights"}` : "Nightly rate"}</dt><dd>{total ?? nightly}</dd></div>
            </dl>
            {total && <p className="booking-total"><span>Demo total <small>NGN</small></span><strong>{total}</strong></p>}
            <p className="booking-rate-note">Illustrative rates. Contact Sants Hotel to confirm pricing and availability.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
