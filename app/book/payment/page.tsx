import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/editorial";
import { demoAmount } from "@/lib/booking-demo";
import { isDemoReference, isTestCheckoutConfigured, verifyTestCheckout } from "@/lib/paystack-demo";

export const metadata: Metadata = { title: "Test payment result" };

export default async function PaymentPage({ searchParams }: PageProps<"/book/payment">) {
  const { reference, trxref } = await searchParams;
  const id = typeof reference === "string" ? reference : typeof trxref === "string" ? trxref : "";
  const canVerify = isTestCheckoutConfigured() && isDemoReference(id);
  const verified = canVerify && await verifyTestCheckout(id).catch(() => false);

  return (
    <>
      <PageHeading
        label="Paystack test checkout"
        title="Payment"
        emphasis={verified ? "verified." : "pending."}
        description={verified
          ? "Paystack confirmed the test transaction. No money moved and no room was reserved."
          : "A successful test transaction has yet to be verified."}
      />
      <section className="shell section-space" aria-label="Test payment result">
        <div className="booking-panel booking-return">
          {verified && (
            <>
              <div className="booking-payment-note">
                <ShieldCheck size={24} strokeWidth={1.45} aria-hidden="true" />
                <strong>Test payment complete</strong>
              </div>
              <dl className="booking-review">
                <div><dt>Test reference</dt><dd>{id}</dd></div>
                <div><dt>Test amount</dt><dd>{demoAmount}</dd></div>
                <div><dt>Amount charged</dt><dd>₦0</dd></div>
              </dl>
            </>
          )}
          <div className="booking-actions">
            {!verified && canVerify && (
              <form action="/book/payment">
                <input type="hidden" name="reference" value={id} />
                <button type="submit" className="text-link">Check again</button>
              </form>
            )}
            <Link href="/book" className="button button--gold">Back to booking demo <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
