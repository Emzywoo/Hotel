import { PageHeading } from "@/components/editorial";
import { MagneticLink } from "@/components/magnetic-link";

export default function NotFound() {
  return (
    <>
      <PageHeading label="404" title="Page" emphasis="unavailable." description="Return to the Sants Hotel homepage." />
      <div className="shell not-found-action"><MagneticLink href="/">Return home</MagneticLink></div>
    </>
  );
}
