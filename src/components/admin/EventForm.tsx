"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { CITY_LABELS, fromLocalParts, toLocalParts, type EventRow } from "@/lib/events";

type City = EventRow["chapter"];

type FormState = {
  title: string;
  date: string;
  time: string;
  chapter: City;
  location: string;
  address: string;
  description: string;
  rsvpUrl: string;
  imageUrl: string;
  isPublic: boolean;
};

function initialState(event?: EventRow): FormState {
  if (!event) {
    return {
      title: "",
      date: "",
      time: "19:00",
      chapter: "miami",
      location: "",
      address: "",
      description: "",
      rsvpUrl: "",
      imageUrl: "",
      isPublic: true,
    };
  }
  const { date, time } = toLocalParts(event.date, event.chapter);
  return {
    title: event.title,
    date,
    time,
    chapter: event.chapter,
    location: event.location,
    address: event.address ?? "",
    description: event.description,
    rsvpUrl: event.rsvp_url ?? "",
    imageUrl: event.image_url ?? "",
    isPublic: event.is_public,
  };
}

const MAX_IMAGE_MB = 5;

/** Add / edit an event. Writes straight to Supabase; RLS limits it to admins. */
export function EventForm({ event }: { event?: EventRow }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => initialState(event));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const uploadImage = async (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setError(`Images must be under ${MAX_IMAGE_MB} MB.`);
      return;
    }
    setUploading(true);
    const supabase = createClient();
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("event-images")
      .upload(path, file, { contentType: file.type });
    setUploading(false);
    if (upErr) {
      setError("Image upload failed: " + upErr.message);
      return;
    }
    const { data } = supabase.storage.from("event-images").getPublicUrl(path);
    set("imageUrl", data.publicUrl);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const rsvp = form.rsvpUrl.trim();
    if (rsvp && !/^https?:\/\//i.test(rsvp)) {
      setError("The RSVP link should start with https://");
      return;
    }

    setSaving(true);
    const supabase = createClient();
    const row = {
      title: form.title.trim(),
      date: fromLocalParts(form.date, form.time, form.chapter),
      chapter: form.chapter,
      location: form.location.trim(),
      address: form.address.trim() || null,
      description: form.description.trim(),
      rsvp_url: rsvp || null,
      image_url: form.imageUrl.trim() || null,
      is_public: form.isPublic,
    };

    const { error: saveErr } = event
      ? await supabase.from("events").update(row).eq("id", event.id)
      : await supabase.from("events").insert(row);

    setSaving(false);
    if (saveErr) {
      setError("Could not save the event: " + saveErr.message);
      return;
    }
    router.push("/admin/events");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <div>
        <label htmlFor="title" className="field-label">Event name *</label>
        <input id="title" className="field" required maxLength={120} value={form.title} onChange={(e) => set("title", e.target.value)} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="field-label">Date *</label>
          <input id="date" type="date" className="field [color-scheme:dark]" required value={form.date} onChange={(e) => set("date", e.target.value)} />
        </div>
        <div>
          <label htmlFor="time" className="field-label">Start time *</label>
          <input id="time" type="time" className="field [color-scheme:dark]" required value={form.time} onChange={(e) => set("time", e.target.value)} />
        </div>
      </div>

      <div>
        <span className="field-label">City *</span>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(CITY_LABELS) as City[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => set("chapter", c)}
              aria-pressed={form.chapter === c}
              className={`py-3 px-2 border text-sm font-body transition-colors ${
                form.chapter === c ? "border-pink text-pink" : "border-border-light text-white/70 hover:border-white/50"
              }`}
            >
              {CITY_LABELS[c]}
            </button>
          ))}
        </div>
        <p className="font-body text-xs text-white/40 mt-2">Time is local to the city.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="location" className="field-label">Venue *</label>
          <input id="location" className="field" required placeholder="e.g. Soho Beach House" value={form.location} onChange={(e) => set("location", e.target.value)} />
        </div>
        <div>
          <label htmlFor="address" className="field-label">Address</label>
          <input id="address" className="field" placeholder="Optional" value={form.address} onChange={(e) => set("address", e.target.value)} />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="field-label">Short description *</label>
        <textarea id="description" rows={4} className="field resize-y" required maxLength={1500} value={form.description} onChange={(e) => set("description", e.target.value)} />
      </div>

      <div>
        <label htmlFor="rsvpUrl" className="field-label">RSVP link</label>
        <input id="rsvpUrl" type="url" className="field" placeholder="https://partiful.com/e/…" value={form.rsvpUrl} onChange={(e) => set("rsvpUrl", e.target.value)} />
        <p className="font-body text-xs text-white/40 mt-2">Paste the Partiful (or any) link. Leave blank to show &ldquo;RSVP opens soon&rdquo;.</p>
      </div>

      <div>
        <span className="field-label">Image</span>
        {form.imageUrl ? (
          <div className="relative w-full max-w-sm aspect-[4/3] bg-dark-gray">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={form.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => set("imageUrl", "")}
              aria-label="Remove image"
              className="absolute top-2 right-2 p-1.5 bg-black/80 text-white hover:text-pink"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center gap-2 w-full max-w-sm aspect-[4/3] border border-dashed border-border-light text-white/50 hover:border-pink hover:text-pink cursor-pointer transition-colors">
            {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ImagePlus className="w-6 h-6" />}
            <span className="font-body text-sm">{uploading ? "Uploading…" : "Upload an image (optional)"}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])}
            />
          </label>
        )}
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" className="mt-1 w-4 h-4 accent-[#F2BCC7]" checked={form.isPublic} onChange={(e) => set("isPublic", e.target.checked)} />
        <span className="font-body text-sm">
          Published
          <span className="block text-white/50">Untick to save as a draft that only admins can see.</span>
        </span>
      </label>

      {error && <p role="alert" className="font-body text-sm text-red-300">{error}</p>}

      <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4 border-t border-border">
        <button type="button" onClick={() => router.push("/admin/events")} className="btn-outline">
          Cancel
        </button>
        <button type="submit" disabled={saving || uploading} className="btn-primary disabled:opacity-50">
          {saving ? "Saving…" : event ? "Save Changes" : "Add Event"}
        </button>
      </div>
    </form>
  );
}
