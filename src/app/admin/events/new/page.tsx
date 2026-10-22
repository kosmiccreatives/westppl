import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EventForm } from "@/components/admin/EventForm";

export default function NewEventPage() {
  return (
    <div>
      <Link href="/admin/events" className="inline-flex items-center gap-2 font-caps text-[10px] text-muted hover:text-white">
        <ArrowLeft className="w-3.5 h-3.5" /> Events
      </Link>
      <h1 className="font-headline text-4xl mt-4 mb-8">New Event</h1>
      <EventForm />
    </div>
  );
}
