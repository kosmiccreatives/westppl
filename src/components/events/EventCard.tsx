import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  CITY_LABELS,
  formatEventBadge,
  formatEventDay,
  formatEventTime,
  type EventRow,
} from "@/lib/events";

/** One event in the editorial list: date, image, details, RSVP. */
export function EventCard({ event }: { event: EventRow }) {
  const badge = formatEventBadge(event.date, event.chapter);

  return (
    <article className="grid grid-cols-[auto_1fr] md:grid-cols-[7rem_1fr_16rem] gap-x-6 md:gap-x-10 gap-y-5 py-10 border-t border-border">
      {/* Date */}
      <div className="w-16 md:w-auto">
        <p className="font-caps text-[10px] text-pink">{badge.month}</p>
        <p className="font-headline text-5xl md:text-6xl leading-none mt-1">{badge.day}</p>
      </div>

      {/* Details */}
      <div className="min-w-0">
        <p className="font-caps text-[10px] text-white/50">
          {formatEventDay(event.date, event.chapter)} &middot; {formatEventTime(event.date, event.chapter)}
        </p>
        <h3 className="font-headline text-3xl md:text-4xl mt-2">
          <Link href={`/events/${event.id}`} className="hover:text-pink transition-colors">
            {event.title}
          </Link>
        </h3>
        <p className="flex items-center gap-1.5 font-body text-sm text-white/60 mt-2">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden />
          {event.location}, {CITY_LABELS[event.chapter]}
        </p>
        <p className="font-body text-white/70 mt-4 max-w-xl line-clamp-3">{event.description}</p>
        <div className="flex flex-wrap items-center gap-6 mt-6">
          {event.rsvp_url ? (
            <a
              href={event.rsvp_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2.5 px-5"
            >
              RSVP <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" aria-hidden />
            </a>
          ) : (
            <span className="font-caps text-[10px] text-white/40">RSVP opens soon</span>
          )}
          <Link
            href={`/events/${event.id}`}
            className="font-caps text-[10px] text-white/60 hover:text-pink transition-colors"
          >
            Details
          </Link>
        </div>
      </div>

      {/* Image */}
      {event.image_url && (
        <Link
          href={`/events/${event.id}`}
          tabIndex={-1}
          aria-hidden
          className="col-span-2 md:col-span-1 md:col-start-3 md:row-start-1 block relative aspect-[4/3] overflow-hidden bg-dark-gray"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- admin-supplied URLs from any host */}
          <img
            src={event.image_url}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </Link>
      )}
    </article>
  );
}

/** Shown when no events are published. */
export function EventsEmptyState() {
  return (
    <div className="border-t border-border py-16 md:py-24 text-center">
      <p className="font-headline text-3xl md:text-4xl">Nothing on the calendar just yet.</p>
      <p className="font-body text-white/60 mt-4 max-w-md mx-auto">
        New gatherings are announced here and on Instagram first. Members hear
        about them before anyone else.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <Link href="/apply" className="btn-primary">
          Apply for Membership
        </Link>
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          Follow on Instagram
        </a>
      </div>
    </div>
  );
}
