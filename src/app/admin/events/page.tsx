"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { CITY_LABELS, formatEventDay, formatEventTime, type EventRow } from "@/lib/events";

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showPast, setShowPast] = useState(false);
  const [now] = useState(() => Date.now());

  useEffect(() => {
    createClient()
      .from("events")
      .select("*")
      .order("date", { ascending: true })
      .then(({ data, error }) => {
        if (error) setError("Could not load events.");
        else setEvents(data ?? []);
        setLoading(false);
      });
  }, []);

  const remove = async (event: EventRow) => {
    if (!confirm(`Delete “${event.title}”? This can't be undone.`)) return;
    const { error } = await createClient().from("events").delete().eq("id", event.id);
    if (error) {
      setError("Could not delete: " + error.message);
      return;
    }
    setEvents((list) => list.filter((e) => e.id !== event.id));
  };

  const togglePublished = async (event: EventRow) => {
    const is_public = !event.is_public;
    const { error } = await createClient().from("events").update({ is_public }).eq("id", event.id);
    if (error) {
      setError("Could not update: " + error.message);
      return;
    }
    setEvents((list) => list.map((e) => (e.id === event.id ? { ...e, is_public } : e)));
  };

  const cutoff = now - 6 * 60 * 60 * 1000;
  const upcoming = events.filter((e) => new Date(e.date).getTime() >= cutoff);
  const past = events.filter((e) => new Date(e.date).getTime() < cutoff).reverse();
  const shown = showPast ? past : upcoming;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-headline text-4xl">Events</h1>
          <p className="font-body text-sm text-muted mt-1">
            Published events appear on the website immediately.
          </p>
        </div>
        <Link href="/admin/events/new" className="btn-primary gap-2">
          <Plus className="w-4 h-4" /> Add Event
        </Link>
      </div>

      <div className="flex gap-2 mb-6" role="tablist">
        {[
          { label: `Upcoming (${upcoming.length})`, past: false },
          { label: `Past (${past.length})`, past: true },
        ].map((tab) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={showPast === tab.past}
            onClick={() => setShowPast(tab.past)}
            className={`px-4 py-2 font-caps text-[10px] border transition-colors ${
              showPast === tab.past ? "border-pink text-pink" : "border-border text-muted hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="font-body text-sm text-red-300 mb-6">{error}</p>}
      {loading && <p className="font-caps text-xs text-muted">Loading…</p>}

      {!loading && shown.length === 0 && (
        <div className="border border-border p-10 text-center">
          <p className="font-body text-muted">
            {showPast ? "No past events." : "No upcoming events yet."}
          </p>
          {!showPast && (
            <Link href="/admin/events/new" className="btn-pink mt-6">
              Add your first event
            </Link>
          )}
        </div>
      )}

      <ul className="space-y-3">
        {shown.map((event) => (
          <li key={event.id} className="border border-border p-4 sm:p-5 flex gap-4">
            <div className="hidden sm:block w-24 h-20 shrink-0 bg-dark-gray relative overflow-hidden">
              {event.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={event.image_url} alt="" className="absolute inset-0 w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`font-caps text-[9px] px-2 py-0.5 ${
                    event.is_public ? "bg-pink/15 text-pink" : "bg-white/10 text-white/60"
                  }`}
                >
                  {event.is_public ? "Published" : "Draft"}
                </span>
                {!event.rsvp_url && <span className="font-caps text-[9px] px-2 py-0.5 bg-white/5 text-white/50">No RSVP link</span>}
              </div>
              <p className="font-headline text-2xl mt-2 truncate">{event.title}</p>
              <p className="font-body text-sm text-muted mt-1">
                {formatEventDay(event.date, event.chapter)} · {formatEventTime(event.date, event.chapter)} ·{" "}
                {event.location}, {CITY_LABELS[event.chapter]}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
                <Link href={`/admin/events/${event.id}`} className="inline-flex items-center gap-1.5 font-caps text-[10px] text-white hover:text-pink">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </Link>
                <button onClick={() => togglePublished(event)} className="font-caps text-[10px] text-white/70 hover:text-pink">
                  {event.is_public ? "Unpublish" : "Publish"}
                </button>
                {event.is_public && (
                  <a href={`/events/${event.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-caps text-[10px] text-white/70 hover:text-pink">
                    <ExternalLink className="w-3.5 h-3.5" /> View
                  </a>
                )}
                <button onClick={() => remove(event)} className="inline-flex items-center gap-1.5 font-caps text-[10px] text-red-300/80 hover:text-red-300">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
