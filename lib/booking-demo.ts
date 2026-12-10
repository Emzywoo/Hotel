import { roomConcepts } from "./hotel";

export const DEMO_AMOUNT_KOBO = 10_000;

export const demoAmount = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
}).format(DEMO_AMOUNT_KOBO / 100);

const dateLabel = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function getRoomConcept(id: string | undefined) {
  return roomConcepts.find((room) => room.id === id) ?? roomConcepts[0];
}

export function hotelDate(daysAhead = 0) {
  // Asaba uses West Africa Time (UTC+01:00) year-round.
  return new Date(Date.now() + (1 + 24 * daysAhead) * 3_600_000).toISOString().slice(0, 10);
}

export function formatStayDate(date: string) {
  return date ? dateLabel.format(new Date(date)) : "Choose a date";
}

export function countNights(arrival: string, departure: string) {
  return Math.max(0, (Date.parse(departure) - Date.parse(arrival)) / 86_400_000 || 0);
}
