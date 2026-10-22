"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EventForm } from "@/components/admin/EventForm";
import { createClient } from "@/lib/supabase/client";
import type { EventRow } from "@/lib/events";

export default function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [event, setEvent] = useState<EventRow | null | undefined>(undefined);

  useEffect(() => {
    createClient()
      .from("events")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => setEvent(data ?? null));
  }, [id]);

  return (
    <div>
      <Link href="/admin/events" className="inline-flex items-center gap-2 font-caps text-[10px] text-muted hover:text-white">
        <ArrowLeft className="w-3.5 h-3.5" /> Events
      </Link>
      <h1 className="font-headline text-4xl mt-4 mb-8">Edit Event</h1>
      {event === undefined && <p className="font-caps text-xs text-muted">Loading…</p>}
      {event === null && <p className="font-body text-muted">This event doesn&apos;t exist anymore.</p>}
      {event && <EventForm event={event} />}
    </div>
  );
}
