import type { Metadata } from "next";
import { PageHeading, StayInvitation } from "@/components/editorial";
import { Rooms } from "@/components/rooms";
import { ScrollEffects } from "@/components/scroll-effects";

export const metadata: Metadata = {
  title: "Room concepts",
  description: "Explore illustrative accommodation concepts in the Sants Hotel website proposal.",
};

export default function RoomsPage() {
  return (
    <>
      <PageHeading
        label="Accommodation concepts"
        title="Room to"
        emphasis="unwind."
        description="Two illustrative room presentations for the Sants Hotel website proposal. Actual room categories and features are awaiting confirmation."
      />
      <ScrollEffects>
        <Rooms standalone />
        <StayInvitation />
      </ScrollEffects>
    </>
  );
}
