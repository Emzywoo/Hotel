# Sants Hotel website proposal

An independent, unofficial demonstration for Sants Hotel in Asaba, Delta State, Nigeria. The site uses Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Motion and Lucide.

## Run locally

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run the production checks below.

```sh
npm run lint
npm run build
npm run typecheck
npm run start
```

Vercel can deploy this repository with the Next.js preset and the root directory set to the repository root. The default demonstration needs no secrets, reservation backend or Maps API key. The site sets noindex metadata while it is an unofficial proposal.

## Research and content provenance

Reviewed on 10 December 2026.

- The [Google Business listing on Maps](https://www.google.com/maps?cid=1806486329332809888) identifies Sants Hotel at **1 Nwanze Onwusanya Street, off DLA Road, Umuagu, Asaba 320242, Delta, Nigeria** and lists **+234 805 279 1288**. The listing supplies the property pin and telephone link used on the site.
- The listing contains a photograph of the building with Sants Hotel signage and a photograph of a guest room. Use the Maps listing to view the originals. The site uses illustrative imagery pending permission to republish property photographs.
- [Facebook name search](https://www.facebook.com/public/Sants-Hotel), an [Instagram handle check](https://www.instagram.com/santshotel/) and targeted searches using the hotel name, address and phone did not identify an official social profile. Platform access limited independent confirmation. The listing supplies a telephone number, and a hotel-managed WhatsApp channel remains unverified.
- [Hotels.ng’s Asaba directory](https://hotels.ng/hotels-in-delta/asaba) and a [Booking.com name search](https://www.booking.com/searchresults.en-gb.html?ss=Sants+Hotel+Asaba) did not yield a matching listing. Available facility, amenity and room-category details remain pending confirmation.

### Image sources

The lobby is a generated architectural concept for this proposal. The remaining images are locally hosted, cropped and transcoded from Unsplash under the [Unsplash License](https://unsplash.com/license), which allows commercial use. These are illustrative stock images.

| Local asset | Source |
| --- | --- |
| `lobby.webp` | Generated for this proposal |
| `lounge.webp` | [Unsplash source](https://images.unsplash.com/photo-1611892440504-42a792e24d32) |
| `room.webp` | [Unsplash source](https://images.unsplash.com/photo-1618773928121-c32242e63f39) |
| `suite.webp` | [Unsplash source](https://images.unsplash.com/photo-1590490360182-c33d57733427) |
| `detail.webp` | [Unsplash source](https://images.unsplash.com/photo-1566665797739-1674de7a421a) |

## Content configuration

The property information, verified facilities, directions, imagery and room presentation are defined in [lib/hotel.ts](lib/hotel.ts). The telephone link uses the public listing. A WhatsApp link appears after a confirmed number is supplied there. The map embed loads after a visitor requests it. The enquiry form previews and copies a draft in the browser without submitting, storing or charging anything.

For an authorized launch, ask management to confirm the property details and room inventory, and obtain permission for any replacement hotel photographs. Update the site’s proposal and indexing metadata once management approves publication.

## Reservation and checkout demonstration

Visit `/book` or choose a concept on the Rooms page. Visitors can choose dates and guests, use sample guest details, review the stay, simulate payment and view a sample receipt. The walkthrough keeps entries in the current tab and clears them on reload. The separate contact enquiry still creates a copyable draft.

The Classic (₦52,000 per night) and The Suite (₦78,000 per night) use illustrative rates informed by the range of public listings in [Asaba](https://hotels.ng/hotels-in-delta/asaba). They are demonstration prices. The walkthrough creates no inventory hold, payment, saved reservation or confirmation email.

### Optional hosted test checkout

To demonstrate Paystack's hosted test checkout, set `PAYSTACK_TEST_SECRET_KEY` to a Paystack test secret in Vercel. Live keys are rejected. Set `BOOKING_DEMO_ORIGIN` to the site's origin if visitors use a custom domain. Otherwise the Vercel deployment URL is used. For local testing, set the origin to `http://localhost:3000`.

Checkout uses a fixed sample email. The server validates the room, dates and payment method, then calculates the test amount from the room rate and number of nights. The server checks the Paystack transaction status, test mode, reference, amount, currency and sample email before showing a verified test receipt. The site forwards no guest form data to Paystack.

Real reservations require approved room inventory and rates, an authorized hotel merchant account, persistent booking records, a verified payment webhook and agreed cancellation, refund and confirmation procedures.

## Prince Positive proposal

The artist demo lives at `/demos/prince-positive`. Sants retains its original root site, booking paths and share image URL.

The supplied Prince Positive event flyer is the source for the artist's name, event types, Asaba focus and WhatsApp number. Confirm contact ownership and publishing approval with the artist. The website links to indexed [Control Concert footage](https://www.youtube.com/watch?v=DJXmbVhwl1Y) and a [public Asaba clip](https://www.instagram.com/reel/DdRc87nIWlY/). The hero and share card use an original generated stage image labelled as illustrative. The draft form runs in the browser and hands off to WhatsApp only on visitor action.

The artist homepage also resolves at `https://prince-positive-sax.vercel.app/`. To use a different attached domain, set the build environment variable `PRINCE_POSITIVE_SITE_URL` to its HTTPS origin and redeploy. The Sants homepage remains on its original domain.

### Artist Studio and performance checkout

Prince Positive’s performance cards open a three-step checkout with example NGN rates, sample card or transfer payments, a downloadable receipt and a real WhatsApp quote link. Payment is simulated. No card or bank details are requested, and a sample order does not reserve a date.

Use `/demos/prince-positive/admin` to open Artist Studio. Create a draft or publish an update with an optional cover photo to the public Artist updates section, edit or unpublish it, and mark sample booking orders Reviewed or Closed. Posts and orders are stored in the visitor’s browser. Preview access is intentionally public.
