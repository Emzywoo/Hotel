import type { Metadata } from "next";
import { EditorialImage, Facilities, PageHeading, StayInvitation } from "@/components/editorial";
import { ScrollEffects } from "@/components/scroll-effects";
import { photos } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "About the hotel",
  description: "About the independent website proposal for Sants Hotel in Asaba, Delta State.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeading
        label="About Sants Hotel"
        title="A welcome"
        emphasis="to Asaba."
        description="An independent website proposal for Sants Hotel in Delta State, Nigeria."
      />
      <ScrollEffects>
        <section className="intro section-space">
          <div className="shell split">
            <div className="intro-copy" data-reveal>
              <p className="eyebrow section-label" data-stagger>The website proposal</p>
              <h2 data-stagger>A first look <em>at Sants.</em></h2>
              <p data-stagger>Find Sants Hotel off DLA Road in Umuagu, Asaba. The contact page includes directions and the telephone number listed on Google Maps.</p>
              <p data-stagger>Photographs show visual concepts. Hotel photography, room information and WhatsApp details are awaiting approval or confirmation.</p>
            </div>
            <EditorialImage photo={photos.lobby} />
          </div>
        </section>
        <Facilities />
        <StayInvitation />
      </ScrollEffects>
    </>
  );
}
