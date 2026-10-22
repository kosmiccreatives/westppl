import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { EventCard, EventsEmptyState } from "@/components/events/EventCard";
import { getUpcomingEvents } from "@/lib/events";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming West PPL gatherings — dinners, music nights, mornings by the water, and evenings worth showing up for.",
};

export default async function EventsPage() {
  const events = await getUpcomingEvents();

  return (
    <PageShell>
      <section className="pt-36 lg:pt-44 pb-24 px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="max-w-[1200px] mx-auto">
          <header className="mb-14 md:mb-20 max-w-2xl">
            <p className="font-caps text-pink">Gatherings</p>
            <h1 className="font-headline text-6xl md:text-8xl mt-4">Upcoming</h1>
            <span className="rule-pink mt-6" />
            <p className="font-body text-lg text-white/70 mt-6">
              Small rooms, good tables, and the people around them. Most
              gatherings are for members and their guests.
            </p>
          </header>

          {events.length === 0 ? (
            <EventsEmptyState />
          ) : (
            <div className="border-b border-border">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
