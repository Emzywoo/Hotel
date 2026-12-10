import { randomUUID } from "node:crypto";
import { DEMO_AMOUNT_KOBO } from "./booking-demo";

const demoEmail = "reservation-demo@example.com";
const referencePattern = /^sants-demo-[a-f0-9]{32}$/;

function testCheckoutConfig() {
  const secret = process.env.PAYSTACK_TEST_SECRET_KEY?.trim();
  const origin = process.env.BOOKING_DEMO_ORIGIN || (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`);
  if (!secret?.startsWith("sk_test_") || !origin) return null;

  try {
    const url = new URL(origin);
    const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    if ((!local && url.protocol !== "https:") || url.username || url.password) return null;
    return { secret, origin: url.origin };
  } catch {
    return null;
  }
}

export function isTestCheckoutConfigured() {
  return Boolean(testCheckoutConfig());
}

export function isDemoReference(reference: string) {
  return referencePattern.test(reference);
}

async function paystackRequest<T>(path: string, secret: string, init: RequestInit = {}) {
  const response = await fetch(`https://api.paystack.co/transaction/${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  const payload = await response.json() as { status: boolean; data?: T };
  if (!response.ok || payload.status !== true || !payload.data) throw new Error("Paystack test request failed.");
  return payload.data;
}

export async function initializeTestCheckout(origin: string | null) {
  const config = testCheckoutConfig();
  if (!config || origin !== config.origin) return null;

  const reference = `sants-demo-${randomUUID().replace(/-/g, "")}`;
  const data = await paystackRequest<{ authorization_url: string; reference: string }>("initialize", config.secret, {
    method: "POST",
    body: JSON.stringify({
      email: demoEmail,
      amount: DEMO_AMOUNT_KOBO,
      currency: "NGN",
      reference,
      callback_url: `${config.origin}/book/payment`,
    }),
  });

  const checkout = new URL(data.authorization_url);
  if (checkout.origin !== "https://checkout.paystack.com" || data.reference !== reference || checkout.username || checkout.password) {
    throw new Error("Unexpected Paystack test checkout.");
  }
  return checkout.href;
}

export async function verifyTestCheckout(reference: string) {
  const config = testCheckoutConfig();
  if (!config || !isDemoReference(reference)) return false;

  const data = await paystackRequest<{
    domain: string;
    status: string;
    reference: string;
    amount: number;
    currency: string;
    customer?: { email?: string };
  }>(`verify/${reference}`, config.secret);

  return data.domain === "test"
    && data.status === "success"
    && data.reference === reference
    && data.amount === DEMO_AMOUNT_KOBO
    && data.currency === "NGN"
    && data.customer?.email === demoEmail;
}
