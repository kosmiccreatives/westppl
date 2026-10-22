import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";

export type EventRow = Database["public"]["Tables"]["events"]["Row"];

export const CITY_LABELS: Record<EventRow["chapter"], string> = {
  miami: "Miami",
  la: "Los Angeles",
  nyc: "New York",
};

/** Read-only public client: RLS only exposes events marked public. */
function publicClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );
}

/** Published events that haven't ended yet, soonest first. */
export async function getUpcomingEvents(limit?: number): Promise<EventRow[]> {
  // Keep an event listed for a few hours after it starts.
  const cutoff = new Date(Date.now() - 6 * 60 * 60 * 1000);

  let query = publicClient()
    .from("events")
    .select("*")
    .eq("is_public", true)
    .gte("date", cutoff.toISOString())
    .order("date", { ascending: true });
  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  if (error) {
    console.error("Failed to load events:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getEvent(id: string): Promise<EventRow | null> {
  const { data } = await publicClient()
    .from("events")
    .select("*")
    .eq("id", id)
    .eq("is_public", true)
    .maybeSingle();
  return data ?? null;
}

type City = EventRow["chapter"];

/** Each event is entered and shown in its own city's local time. */
export function cityTimeZone(city: City) {
  return city === "la" ? "America/Los_Angeles" : "America/New_York";
}

export function formatEventDay(iso: string, city: City) {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: cityTimeZone(city),
  });
}

export function formatEventTime(iso: string, city: City) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: cityTimeZone(city),
  });
}

export function formatEventBadge(iso: string, city: City) {
  const d = new Date(iso);
  const timeZone = cityTimeZone(city);
  return {
    month: d.toLocaleDateString("en-US", { month: "short", timeZone }).toUpperCase(),
    day: d.toLocaleDateString("en-US", { day: "numeric", timeZone }),
  };
}

/** Split an ISO instant into the city's local "YYYY-MM-DD" and "HH:mm". */
export function toLocalParts(iso: string, city: City) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: cityTimeZone(city),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
}

/** Turn a city-local date + time into an ISO instant (handles DST). */
export function fromLocalParts(date: string, time: string, city: City) {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  const asUtc = Date.UTC(y, mo - 1, d, h, mi);
  // What wall-clock time does that UTC instant show in the city? The gap is the offset.
  const shown = toLocalParts(new Date(asUtc).toISOString(), city);
  const [sy, smo, sd] = shown.date.split("-").map(Number);
  const [sh, smi] = shown.time.split(":").map(Number);
  const offset = Date.UTC(sy, smo - 1, sd, sh, smi) - asUtc;
  return new Date(asUtc - offset).toISOString();
}
