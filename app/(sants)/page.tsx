import { Facilities, Introduction, StayInvitation } from "@/components/editorial";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Rooms } from "@/components/rooms";
import { ScrollEffects } from "@/components/scroll-effects";

export default function Home() {
  return (
    <>
      <Hero />
      <aside className="proposal-strip">
        <div className="shell">
          <span className="proposal-mark" aria-hidden="true" />
          <p>Unofficial website proposal <span aria-hidden="true">·</span> Illustrative photography</p>
        </div>
      </aside>
      <ScrollEffects>
        <Introduction />
        <Rooms />
        <Gallery />
        <Facilities />
        <StayInvitation />
      </ScrollEffects>
    </>
  );
}
