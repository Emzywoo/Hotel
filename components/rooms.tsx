import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { roomConcepts } from "@/lib/hotel";
import { RoomCard } from "./room-card";

export function Rooms({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="rooms section-space" id="rooms" aria-label="Accommodation concepts">
      <div className="shell">
        {!standalone && (
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow section-label" data-stagger>Accommodation concepts</p>
              <h2 data-stagger>Room to <em>unwind.</em></h2>
            </div>
            <Link href="/rooms" className="text-link" data-stagger>Explore accommodation <ArrowUpRight size={16} /></Link>
          </div>
        )}
        <div className="rooms-grid">
          {roomConcepts.map((room) => <RoomCard key={room.name} {...room} />)}
        </div>
        <p className="section-note">Room categories, features and availability are subject to confirmation by hotel management.</p>
      </div>
    </section>
  );
}
