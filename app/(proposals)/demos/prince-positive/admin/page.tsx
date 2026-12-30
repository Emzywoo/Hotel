import type { Metadata } from "next";
import { ArtistStudio } from "./studio";

export const metadata: Metadata = { title: "Artist Studio" };

export default function AdminPage() {
  return <ArtistStudio />;
}
