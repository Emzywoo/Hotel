const defaultOrigin = "https://hotel-iota-tawny.vercel.app";
const origin = process.env.PRINCE_POSITIVE_SITE_URL || defaultOrigin;

export const prince = {
  path: "/demos/prince-positive",
  url: new URL("/demos/prince-positive", origin).href,
  whatsapp: "https://wa.me/2349057810264",
  performance: "https://www.youtube.com/watch?v=DJXmbVhwl1Y",
  reel: "https://www.instagram.com/reel/DdRc87nIWlY/",
} as const;

export const occasions = [
  { id: "wedding", label: "Weddings", description: "Ceremonies, cocktail hour and reception moments." },
  { id: "private", label: "Private celebrations", description: "Birthday surprises, anniversaries and house openings." },
  { id: "corporate", label: "Corporate events", description: "Conferences, dinners and company celebrations." },
  { id: "concert", label: "Concerts", description: "Live stages, showcases and special performances." },
] as const;

export function lagosDate() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return [get("year"), get("month"), get("day")].join("-");
}
