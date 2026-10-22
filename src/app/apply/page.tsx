"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { site } from "@/lib/site";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  chapter: "",
  socialPlatform: "instagram",
  socialHandle: "",
  address: "",
  birthday: "",
  industry: "",
  title: "",
  company: "",
  referral: "",
  why: "",
  contribution: "",
  reference1Name: "",
  reference1Email: "",
  reference2Name: "",
  reference2Email: "",
  website: "", // honeypot — hidden from people
};

type FormState = typeof initialForm;

const industries = [
  "Art & Design",
  "Entertainment & Media",
  "Fashion & Beauty",
  "Finance & Investment",
  "Food & Hospitality",
  "Healthcare & Wellness",
  "Legal",
  "Real Estate",
  "Technology",
  "Other",
];

function Field({
  label,
  htmlFor,
  required,
  hint,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">
        {label}
        {required ? <span className="text-pink"> *</span> : <span className="normal-case tracking-normal font-normal text-white/40"> (optional)</span>}
      </label>
      {children}
      {hint && <p className="font-body text-xs text-white/40 mt-2">{hint}</p>}
    </div>
  );
}

function Fieldset({ legend, note, children }: { legend: string; note?: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border pt-10">
      <legend className="font-headline text-2xl md:text-3xl float-left w-full mb-2">{legend}</legend>
      {note && <p className="clear-both font-body text-sm text-white/60 mb-6 max-w-lg">{note}</p>}
      <div className="clear-both grid sm:grid-cols-2 gap-6 pt-4">{children}</div>
    </fieldset>
  );
}

export default function ApplyPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error);
      }
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        (err instanceof Error && err.message) ||
          "Something went wrong submitting your application. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <PageShell>
        <section className="pt-40 lg:pt-48 pb-32 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto text-center"
            role="status"
          >
            <div className="w-14 h-14 rounded-full border border-pink flex items-center justify-center mx-auto mb-8">
              <Check className="w-6 h-6 text-pink" aria-hidden />
            </div>
            <h1 className="font-headline text-5xl md:text-6xl">Thank you, {form.firstName}.</h1>
            <p className="font-body text-lg text-white/70 mt-6">
              Your application is in. Every one is read by a person, so give us
              a little time — we&apos;ll be in touch by email either way.
            </p>
            <p className="font-body text-white/50 mt-4">
              In the meantime, follow along on{" "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-pink hover:underline">
                Instagram
              </a>
              .
            </p>
            <Link href="/" className="btn-outline mt-10 inline-flex items-center gap-2">
              Back to Home
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </motion.div>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      {/* Intro */}
      <section className="pt-36 lg:pt-44 pb-12 px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="font-caps text-pink">Membership</p>
            <h1 className="font-headline text-6xl md:text-8xl mt-4">
              Come Say
              <br />
              Hello
            </h1>
            <span className="rule-pink mt-6" />
            <p className="font-body text-lg text-white/70 mt-6 max-w-xl">
              West PPL is built on good people. Tell us a little about
              yourself — who you are, what you&apos;re into, and what you&apos;d
              bring to the table.
            </p>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 lg:col-start-9 self-end border-l border-border pl-6"
          >
            <p className="font-caps text-[10px] text-white/50">How it works</p>
            <ol className="font-body text-sm text-white/70 mt-4 space-y-3">
              <li><span className="text-pink mr-2">01</span>Apply — it takes about five minutes.</li>
              <li><span className="text-pink mr-2">02</span>A member of our team reads every application.</li>
              <li><span className="text-pink mr-2">03</span>We&apos;ll reach out by email with next steps.</li>
            </ol>
          </motion.aside>
        </div>
      </section>

      {/* Form */}
      <section className="px-6 md:px-10 lg:px-16 xl:px-24 pb-28">
        <form onSubmit={handleSubmit} className="max-w-[1200px] mx-auto space-y-12 lg:pl-0">
          <div className="max-w-3xl space-y-12">
            <Fieldset legend="About You">
              <Field label="First name" htmlFor="firstName" required>
                <input id="firstName" className="field" required autoComplete="given-name" value={form.firstName} onChange={update("firstName")} />
              </Field>
              <Field label="Last name" htmlFor="lastName" required>
                <input id="lastName" className="field" required autoComplete="family-name" value={form.lastName} onChange={update("lastName")} />
              </Field>
              <Field label="Email" htmlFor="email" required>
                <input id="email" type="email" className="field" required autoComplete="email" value={form.email} onChange={update("email")} />
              </Field>
              <Field label="Phone" htmlFor="phone" required>
                <input id="phone" type="tel" className="field" required autoComplete="tel" value={form.phone} onChange={update("phone")} />
              </Field>
              <Field label="City" htmlFor="chapter" required>
                <select id="chapter" className="field" required value={form.chapter} onChange={update("chapter")}>
                  <option value="">Select your city</option>
                  <option value="miami">Miami</option>
                  <option value="nyc">New York</option>
                  <option value="la">Los Angeles</option>
                </select>
              </Field>
              <Field label="Birthday" htmlFor="birthday" required>
                <input id="birthday" type="date" className="field [color-scheme:dark]" required autoComplete="bday" value={form.birthday} onChange={update("birthday")} />
              </Field>
              <Field label="Address" htmlFor="address" required className="sm:col-span-2">
                <input id="address" className="field" required autoComplete="street-address" placeholder="Street, city, state, ZIP" value={form.address} onChange={update("address")} />
              </Field>
              <Field label="Social profile" htmlFor="socialHandle" required className="sm:col-span-2">
                <div className="flex">
                  <select
                    aria-label="Platform"
                    className="field w-auto! border-r-0"
                    value={form.socialPlatform}
                    onChange={update("socialPlatform")}
                  >
                    <option value="instagram">Instagram</option>
                    <option value="linkedin">LinkedIn</option>
                  </select>
                  <input
                    id="socialHandle"
                    className="field min-w-0"
                    required
                    value={form.socialHandle}
                    onChange={update("socialHandle")}
                    placeholder={form.socialPlatform === "linkedin" ? "linkedin.com/in/you" : "@username"}
                  />
                </div>
              </Field>
            </Fieldset>

            <Fieldset legend="What You Do">
              <Field label="Industry" htmlFor="industry">
                <select id="industry" className="field" value={form.industry} onChange={update("industry")}>
                  <option value="">Select industry</option>
                  {industries.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </Field>
              <Field label="Title / role" htmlFor="title">
                <input id="title" className="field" autoComplete="organization-title" value={form.title} onChange={update("title")} />
              </Field>
              <Field label="Company / organization" htmlFor="company" className="sm:col-span-2">
                <input id="company" className="field" autoComplete="organization" value={form.company} onChange={update("company")} />
              </Field>
            </Fieldset>

            <Fieldset legend="A Little More">
              <Field label="How did you hear about West PPL?" htmlFor="referral" required className="sm:col-span-2">
                <input id="referral" className="field" required placeholder="A friend, a member, Instagram, an event…" value={form.referral} onChange={update("referral")} />
              </Field>
              <Field label="Why would you like to join?" htmlFor="why" required className="sm:col-span-2">
                <textarea id="why" rows={4} className="field resize-none" required minLength={10} maxLength={2000} placeholder="A few sentences is plenty." value={form.why} onChange={update("why")} />
              </Field>
              <Field label="What would you bring to the community?" htmlFor="contribution" className="sm:col-span-2">
                <textarea id="contribution" rows={3} className="field resize-none" maxLength={2000} placeholder="Hosting, connecting people, a craft, a great playlist — anything." value={form.contribution} onChange={update("contribution")} />
              </Field>
            </Fieldset>

            <Fieldset legend="References" note="Someone who can vouch for you. A current member is ideal, but any trusted reference works.">
              <Field label="Reference name" htmlFor="reference1Name" required>
                <input id="reference1Name" className="field" required value={form.reference1Name} onChange={update("reference1Name")} />
              </Field>
              <Field label="Reference email" htmlFor="reference1Email" required>
                <input id="reference1Email" type="email" className="field" required value={form.reference1Email} onChange={update("reference1Email")} />
              </Field>
              <Field label="Second reference name" htmlFor="reference2Name">
                <input id="reference2Name" className="field" value={form.reference2Name} onChange={update("reference2Name")} />
              </Field>
              <Field label="Second reference email" htmlFor="reference2Email">
                <input id="reference2Email" type="email" className="field" value={form.reference2Email} onChange={update("reference2Email")} />
              </Field>
            </Fieldset>

            {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
            <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
              <label htmlFor="website">Website</label>
              <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")} />
            </div>

            <div className="border-t border-border pt-10">
              <p className="font-body text-sm text-white/60 max-w-lg">
                We use what you share here only to review your application and
                get in touch. It&apos;s never sold or shared outside our team.
                See our{" "}
                <Link href="/privacy" className="underline underline-offset-4 hover:text-pink">
                  Privacy Policy
                </Link>
                .
              </p>

              {error && (
                <p role="alert" className="font-body text-sm text-red-300 mt-6">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full sm:w-auto mt-8 gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending…" : "Submit Application"}
                {!submitting && <ArrowRight className="w-4 h-4" aria-hidden />}
              </button>
            </div>
          </div>
        </form>
      </section>
    </PageShell>
  );
}
