import { princeOrigin, princePath, santsHost } from "@/lib/prince-site";

const publicSite = new URL(princeOrigin);

export const prince = {
  path: princePath,
  url: new URL(publicSite.hostname === santsHost ? princePath : "/", publicSite).href,
  shareImage: new URL(princePath + "/share.jpg", publicSite).href,
  whatsapp: "https://wa.me/2349057810264",
  performance: "https://www.youtube.com/watch?v=DJXmbVhwl1Y",
  reel: "https://www.instagram.com/reel/DdRc87nIWlY/",
} as const;

export const occasions = [
  { id: "wedding", label: "Wedding Sax", category: "Weddings", description: "Live sax for your entrance, cocktail hour or reception.", duration: "Up to 60 minutes", rate: 250000, tone: "rose" },
  { id: "private", label: "The Surprise Set", category: "Private celebrations", description: "An intimate performance for a birthday, anniversary or house opening.", duration: "Up to 30 minutes", rate: 120000, tone: "amber" },
  { id: "corporate", label: "The After Hours Set", category: "Corporate events", description: "Atmospheric sax for dinners, conferences and company celebrations.", duration: "Up to 90 minutes", rate: 300000, tone: "purple" },
  { id: "concert", label: "Live Stage Set", category: "Concerts", description: "A featured sax performance for a concert, showcase or live production.", duration: "Set planning included", rate: 350000, tone: "green" },
] as const;

export type Occasion = (typeof occasions)[number];

export const money = (amount: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount);

export function formatEventDate(date: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}

export function lagosDate() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return [get("year"), get("month"), get("day")].join("-");
}
