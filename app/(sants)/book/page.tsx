import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking-flow";
import { PageHeading } from "@/components/editorial";
import { getRoomConcept } from "@/lib/booking-demo";
import { isTestCheckoutConfigured } from "@/lib/paystack-demo";

export const metadata: Metadata = {
  title: "Reservation demo",
  description: "Explore the Sants Hotel reservation and payment demonstration.",
};

export default async function BookingPage({ searchParams }: PageProps<"/book">) {
  const { room } = await searchParams;
  const concept = getRoomConcept(typeof room === "string" ? room : undefined);

  return (
    <>
      <PageHeading
        label="Reservation demo"
        title="Make it"
        emphasis="your stay."
        description="Choose a room concept, review your stay and try a sample checkout. No room is held and no money is charged."
      />
      <BookingFlow key={concept.id} initialRoom={concept.id} hostedCheckout={isTestCheckoutConfigured()} />
    </>
  );
}
