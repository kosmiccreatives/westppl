import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Database } from "@/lib/supabase/types";
import { site } from "@/lib/site";

const text = (max: number) => z.string().trim().max(max);
const optionalText = (max: number) =>
  text(max)
    .optional()
    .transform((v) => (v ? v : null));

const applicationSchema = z.object({
  firstName: text(80).min(1),
  lastName: text(80).min(1),
  email: z.string().trim().toLowerCase().email().max(200),
  phone: text(40).min(7),
  chapter: z.enum(["miami", "la", "nyc"]),
  socialPlatform: z.enum(["instagram", "linkedin"]),
  socialHandle: text(200).min(1),
  address: text(300).min(1),
  birthday: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  industry: optionalText(80),
  title: optionalText(120),
  company: optionalText(120),
  referral: text(300).min(1),
  why: text(2000).min(10),
  contribution: optionalText(2000),
  reference1Name: text(120).min(1),
  reference1Email: z.string().trim().email().max(200),
  reference2Name: optionalText(120),
  reference2Email: z
    .string()
    .trim()
    .max(200)
    .optional()
    .refine((v) => !v || z.string().email().safeParse(v).success)
    .transform((v) => (v ? v : null)),
  // Spam traps: `website` is a hidden field humans never fill; `startedAt` is
  // when the form was rendered (bots submit instantly).
  website: z.string().optional(),
  startedAt: z.number().optional(),
});

// Best-effort per-IP limit (per server instance): 5 submissions / 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let data: z.infer<typeof applicationSchema>;
  try {
    data = applicationSchema.parse(await request.json());
  } catch {
    return NextResponse.json(
      { error: "Please check the form — some fields are missing or invalid." },
      { status: 400 }
    );
  }

  // Looks like a bot: pretend it worked, store nothing.
  const tooFast = data.startedAt !== undefined && Date.now() - data.startedAt < 3000;
  if (data.website || tooFast) {
    return NextResponse.json({ success: true });
  }

  const handle = data.socialHandle.replace(/^@/, "");
  const row = {
    name: `${data.firstName} ${data.lastName}`,
    email: data.email,
    phone: data.phone,
    chapter: data.chapter,
    social_platform: data.socialPlatform,
    social_handle: handle,
    instagram: data.socialPlatform === "instagram" ? handle : null,
    address: data.address,
    birthday: data.birthday,
    industry: data.industry,
    title: data.title,
    company: data.company,
    referral: data.referral,
    why: data.why,
    contribution: data.contribution,
    reference1_name: data.reference1Name,
    reference1_email: data.reference1Email,
    reference2_name: data.reference2Name,
    reference2_email: data.reference2Email,
  };

  try {
    // Prefer the service role (required once migration 0006 closes public
    // inserts); fall back to the anon key until it's configured.
    const db = process.env.SUPABASE_SERVICE_ROLE_KEY
      ? createAdminClient()
      : createClient<Database>(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          { auth: { persistSession: false } }
        );
    const { error } = await db.from("applications").insert(row);
    if (error) throw error;
  } catch (error) {
    console.error("Application insert failed:", error);
    return NextResponse.json(
      { error: "Something went wrong submitting your application. Please try again." },
      { status: 500 }
    );
  }

  // The application is saved; a failed alert email shouldn't fail the request.
  await sendAlertEmail(row).catch((err) => console.error("Alert email failed:", err));

  return NextResponse.json({ success: true });
}

const CITY: Record<string, string> = { miami: "Miami", la: "Los Angeles", nyc: "New York" };

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );
}

async function sendAlertEmail(row: Record<string, string | null>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.APPLICATION_ALERT_EMAIL;
  if (!apiKey || !to) return;

  const fields: [string, string | null][] = [
    ["Name", row.name],
    ["Email", row.email],
    ["Phone", row.phone],
    ["City", CITY[row.chapter ?? ""] ?? row.chapter],
    [row.social_platform === "linkedin" ? "LinkedIn" : "Instagram", row.social_handle],
    ["Heard about us", row.referral],
    ["Why join", row.why],
    ["Contribution", row.contribution],
    ["Work", [row.title, row.company, row.industry].filter(Boolean).join(" · ") || null],
    ["Reference", `${row.reference1_name} <${row.reference1_email}>`],
  ];
  const html = `
    <h2 style="font-family:Helvetica,Arial,sans-serif">New West PPL application</h2>
    <table style="font-family:Helvetica,Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${fields
        .filter(([, v]) => v)
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 16px 6px 0;color:#777;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-line">${escapeHtml(v!)}</td></tr>`
        )
        .join("")}
    </table>
    <p style="font-family:Helvetica,Arial,sans-serif;font-size:14px">
      <a href="${site.url}/admin/applications">Review in admin →</a>
    </p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "West PPL <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: row.email,
      subject: `New application: ${row.name} (${CITY[row.chapter ?? ""] ?? row.chapter})`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
