import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="October 2026">
      <section>
        <h2>Using this site</h2>
        <p>
          By using the West PPL website you agree to these terms. If you
          don&apos;t agree, please don&apos;t use the site.
        </p>
      </section>

      <section>
        <h2>Membership</h2>
        <p>
          Membership is by application. Submitting an application doesn&apos;t
          guarantee acceptance, and West PPL may accept or decline any
          application at its discretion. Please make sure the information you
          provide is accurate.
        </p>
      </section>

      <section>
        <h2>Events</h2>
        <p>
          Event details may change. Some gatherings are for members and their
          guests only. RSVPs may be handled by third-party services such as
          Partiful, which have their own terms. Please be respectful — we may ask
          anyone who isn&apos;t to leave an event or the community.
        </p>
      </section>

      <section>
        <h2>Content</h2>
        <p>
          The West PPL name, logo, and site content belong to West PPL and may
          not be reused without permission.
        </p>
      </section>

      <section>
        <h2>Privacy</h2>
        <p>
          See our <Link href="/privacy">Privacy Policy</Link> for how we handle
          your information.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
