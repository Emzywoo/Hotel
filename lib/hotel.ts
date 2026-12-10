export type Photo = {
  src: string;
  alt: string;
  label: string;
  position?: string;
};

export const photos = {
  lobby: {
    src: "/images/lobby.webp",
    alt: "Illustrative concept of a warmly lit lobby with dark timber, pendant lights and tropical foliage",
    label: "Arrival",
    position: "center 54%",
  },
  lounge: {
    src: "/images/lounge.webp",
    alt: "Illustrative guest room in warm wood with a garden-facing window",
    label: "Warm interiors",
    position: "center 56%",
  },
  room: {
    src: "/images/room.webp",
    alt: "Illustrative neutral-toned guest room with a neatly dressed bed",
    label: "The classic concept",
    position: "center 59%",
  },
  suite: {
    src: "/images/suite.webp",
    alt: "Illustrative guest room with a sitting area and tall curtains",
    label: "The suite concept",
    position: "center 54%",
  },
  detail: {
    src: "/images/detail.webp",
    alt: "Illustrative guest room with a dark paneled headboard",
    label: "Restful details",
    position: "center 58%",
  },
} satisfies Record<string, Photo>;

const mapQuery = "Sants Hotel, Asaba, Delta State, Nigeria";
const googlePlaceId = "ChIJj2XsPvbzQxARoEB7z77tERk";

export const hotel: {
  name: string;
  city: string;
  region: string;
  country: string;
  telephone?: string;
  whatsapp?: string;
  streetAddress: string;
  facilities: string[];
  maps: string;
  mapsEmbed: string;
} = {
  name: "Sants Hotel",
  city: "Asaba",
  region: "Delta State",
  country: "Nigeria",
  streetAddress: "1 Nwanze Onwusanya Street, off DLA Road, Umuagu, Asaba 320242, Delta, Nigeria",
  telephone: "+234 805 279 1288",
  facilities: [],
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}&query_place_id=${googlePlaceId}`,
  mapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
};

export const roomConcepts = [
  {
    id: "classic",
    name: "The Classic",
    demoNightlyKobo: 5_200_000,
    description: "Soft neutrals and clean lines set the tone for a quiet night in.",
    photos: [photos.room, photos.detail],
  },
  {
    id: "suite",
    name: "The Suite",
    demoNightlyKobo: 7_800_000,
    description: "Rich textures and an inviting sitting area offer a slower pace.",
    photos: [photos.suite, photos.lounge],
  },
];

export const navigation = [
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/contact" },
];
