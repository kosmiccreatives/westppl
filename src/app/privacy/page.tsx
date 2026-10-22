import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="October 2026">
      <section>
        <p>
          This policy explains what West PPL collects through this website and
          what we do with it. The short version: we collect only what we need to
          review membership applications and run our events, and we never sell it.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Membership applications:</strong> your name, email, phone,
            city, birthday, address, social profile, work details, references,
            and your answers to our questions.
          </li>
          <li>
            <strong>Site usage:</strong> anonymous analytics (pages visited,
            device and browser type, approximate location) collected by Google
            Analytics using cookies.
          </li>
        </ul>
      </section>

      <section>
        <h2>How we use it</h2>
        <p>
          Application details are used only to review your application, contact
          you about it, and — if you join — to invite you to gatherings. Analytics
          help us understand how the site is used so we can improve it.
        </p>
      </section>

      <section>
        <h2>Who can see it</h2>
        <p>
          Applications are visible only to the small West PPL team that reviews
          them. We use trusted service providers to run the site — Supabase
          (secure data storage), Resend (email notifications), Google Analytics
          (site statistics), and our website host — who process data only on our
          behalf. RSVPs for events are handled by external services such as
          Partiful, under their own privacy policies. We do not sell or rent your
          personal information.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep applications for as long as needed to review them and maintain
          membership records. You can ask us to delete yours at any time.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can ask to see, correct, or delete the information we hold about
          you by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. You
          can block analytics cookies in your browser settings without affecting
          the site.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about this policy? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
