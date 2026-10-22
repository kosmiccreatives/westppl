import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { CITY_LABELS, formatEventDay, formatEventTime, getEvent } from "@/lib/events";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) return { title: "Event" };
  return {
    title: event.title,
    description: event.description.slice(0, 160),
    openGraph: event.image_url ? { images: [event.image_url] } : undefined,
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  // Non-UUID ids would make Postgres error; treat them as not found.
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const event = await getEvent(id);
  if (!event) notFound();

  const city = CITY_LABELS[event.chapter];
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(
    [event.location, event.address, city].filter(Boolean).join(", ")
  )}`;

  return (
    <PageShell>
      <article className="pt-32 lg:pt-40 pb-24 px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="max-w-[1200px] mx-auto">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 font-caps text-[10px] text-white/60 hover:text-pink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden />
            All events
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mt-8">
            {event.image_url && (
              <div className="relative aspect-[4/5] bg-dark-gray overflow-hidden lg:order-2">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin-supplied URLs from any host */}
                <img
                  src={event.image_url}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale"
                />
              </div>
            )}

            <div className={event.image_url ? "" : "lg:col-span-2 max-w-2xl"}>
              <p className="font-caps text-pink">{city}</p>
              <h1 className="font-headline text-5xl md:text-7xl mt-4">{event.title}</h1>
              <span className="rule-pink mt-6" />

              <dl className="mt-8 space-y-4 font-body">
                <div className="flex gap-3">
                  <dt className="sr-only">Date</dt>
                  <Calendar className="w-4 h-4 mt-1 text-white/50 shrink-0" aria-hidden />
                  <dd>
                    {formatEventDay(event.date, event.chapter)}
                    <span className="text-white/60"> &middot; {formatEventTime(event.date, event.chapter)}</span>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="sr-only">Location</dt>
                  <MapPin className="w-4 h-4 mt-1 text-white/50 shrink-0" aria-hidden />
                  <dd>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/30 underline-offset-4 hover:text-pink"
                    >
                      {event.location}
                    </a>
                    {event.address && <span className="block text-white/60">{event.address}</span>}
                  </dd>
                </div>
              </dl>

              <p className="font-body text-lg text-white/80 mt-8 whitespace-pre-line">
                {event.description}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                {event.rsvp_url ? (
                  <a
                    href={event.rsvp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    RSVP <ArrowUpRight className="w-4 h-4 ml-2" aria-hidden />
                  </a>
                ) : (
                  <p className="font-caps text-xs text-white/50 py-3">RSVP opens soon</p>
                )}
                <Link href="/apply" className="btn-outline">
                  Apply for Membership
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
