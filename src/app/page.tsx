import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { FadeIn } from "@/components/motion/FadeIn";
import { EventCard } from "@/components/events/EventCard";
import { getUpcomingEvents } from "@/lib/events";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

const philosophy = ["Be Intentional.", "Be Authentic.", "Be Kind.", "Be Curious.", "Be Present."];

const cities = [
  { name: "Miami", note: "Where it started. Home base." },
  { name: "New York", note: "Gathering as we grow." },
  { name: "Los Angeles", note: "On the horizon." },
];

/** Small "— WEST PPL" attribution tag used at the foot of every spread. */
function Attribution({ dark = false }: { dark?: boolean }) {
  return (
    <p className={`font-caps text-[10px] mt-8 ${dark ? "text-black/50" : "text-white/40"}`}>
      — West PPL
    </p>
  );
}

export default async function Home() {
  const events = await getUpcomingEvents(3);

  return (
    <PageShell>
      {/* ============ COVER — Hero ============ */}
      <section className="relative min-h-[100svh] flex items-end pt-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover grayscale opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
        </div>

        <div className="relative z-10 w-full px-6 md:px-10 lg:px-16 xl:px-24 pb-16 lg:pb-28">
          <div className="max-w-[1600px] mx-auto">
            <FadeIn onView={false} y={30}>
              <p className="font-caps text-pink mb-6">Miami &bull; New York &bull; Los Angeles</p>

              <h1 className="font-headline text-[3.4rem] leading-[0.92] sm:text-7xl lg:text-8xl mb-6 max-w-4xl">
                Good people.
                <br />
                Great places.
                <br />
                Better stories.
              </h1>

              <span className="rule-pink mb-6" />

              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                <p className="font-body text-lg text-white/75 max-w-md">
                  A private social community rooted in Miami. Real connections,
                  curated gatherings, and people worth knowing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/apply" className="btn-primary">
                    Apply for Membership
                  </Link>
                  <Link href="/events" className="btn-outline">
                    Upcoming Events
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ============ SPREAD 1 — Welcome to West (light page / photo) ============ */}
      <section className="grid lg:grid-cols-2">
        <div className="bg-off-white text-black flex flex-col justify-center px-6 md:px-10 lg:px-16 py-20 lg:py-0 order-2 lg:order-1">
          <FadeIn className="max-w-md">
            <h2 className="font-headline text-5xl lg:text-6xl mb-6">
              Welcome
              <br />
              to <span className="text-pink-dark">West</span>.
            </h2>
            <p className="font-body text-lg text-black/70 mb-6 leading-relaxed">
              We&apos;re a private community for people who value connection,
              culture, and a good table — and who&apos;d rather meet in real
              life than scroll past each other.
            </p>
            <p className="font-body text-lg font-medium mb-8">
              Less networking. More friends.
            </p>
            <Link href="/about" className="font-caps text-xs inline-flex items-center gap-2 border-b border-black pb-1 hover:text-pink-dark hover:border-pink-dark transition-colors">
              Our story <ArrowRight className="w-3.5 h-3.5" aria-hidden />
            </Link>
            <Attribution dark />
          </FadeIn>
        </div>

        <div className="relative min-h-[60vw] lg:min-h-[80vh] order-1 lg:order-2">
          <Image
            src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&q=80"
            alt="Poolside at golden hour"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover grayscale"
          />
        </div>
      </section>

      {/* ============ Upcoming events ============ */}
      <section className="py-24 lg:py-32 px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
            <div>
              <p className="font-caps text-pink mb-3">Gatherings</p>
              <h2 className="font-headline text-4xl lg:text-6xl">What&apos;s Coming Up</h2>
            </div>
            {events.length > 0 && (
              <Link href="/events" className="font-caps text-xs inline-flex items-center gap-2 text-white/70 hover:text-pink transition-colors">
                All events <ArrowRight className="w-3.5 h-3.5" aria-hidden />
              </Link>
            )}
          </FadeIn>

          {events.length > 0 ? (
            <div className="border-b border-border">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <FadeIn className="border-t border-border pt-10 grid md:grid-cols-2 gap-8 items-end">
              <p className="font-body text-lg text-white/70 max-w-md">
                Dinners, music nights, slow mornings by the water. The next
                gatherings will be announced here and on{" "}
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-pink hover:underline">
                  Instagram
                </a>{" "}
                soon.
              </p>
              <div className="md:text-right">
                <Link href="/apply" className="btn-pink">
                  Apply to be first to know
                </Link>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* ============ SPREAD 2 — Our Philosophy (portrait / dark page) ============ */}
      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[70vw] lg:min-h-[85vh]">
          <Image
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&q=80"
            alt="Portrait in black and white"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover grayscale"
          />
        </div>

        <div className="bg-charcoal flex flex-col justify-center px-6 md:px-10 lg:px-16 py-20 lg:py-0">
          <FadeIn className="max-w-md">
            <h2 className="font-headline text-4xl lg:text-5xl mb-8">Our Philosophy</h2>
            <ul className="space-y-3 mb-8">
              {philosophy.map((line) => (
                <li key={line} className="font-body text-lg text-white/80">
                  {line}
                </li>
              ))}
            </ul>
            <p className="font-headline text-2xl text-pink">Be West.</p>
          </FadeIn>
        </div>
      </section>

      {/* ============ Cities ============ */}
      <section className="py-24 lg:py-32 px-6 md:px-10 lg:px-16 xl:px-24 border-t border-border">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn>
            <p className="font-caps text-pink mb-3">Where We Gather</p>
            <h2 className="font-headline text-4xl lg:text-6xl mb-12">Rooted in Miami</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 border-t border-border">
            {cities.map((city, i) => (
              <FadeIn
                key={city.name}
                delay={i * 0.08}
                className="py-8 md:py-10 border-b md:border-b-0 md:border-r last:border-r-0 border-border md:px-8 first:md:pl-0"
              >
                <p className={`font-headline text-4xl ${i === 0 ? "text-white" : "text-white/60"}`}>
                  {city.name}
                </p>
                <p className="font-body text-sm text-white/50 mt-2">{city.note}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SPREAD 3 — Pull quote ============ */}
      <section className="grid lg:grid-cols-2 border-t border-border">
        <div className="bg-black flex flex-col justify-center px-6 md:px-10 lg:px-16 py-20 lg:py-0">
          <FadeIn className="max-w-md">
            <span aria-hidden className="quote-mark text-8xl block mb-2">&ldquo;</span>
            <blockquote className="font-headline text-3xl lg:text-4xl leading-[1.05] mb-6">
              Surround yourself with the right people, in the right places,
              doing the right things.
            </blockquote>
            <Attribution />
          </FadeIn>
        </div>

        <div className="relative min-h-[60vw] lg:min-h-[70vh]">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
            alt="A set dinner table"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover grayscale"
          />
        </div>
      </section>

      {/* ============ Closing CTA ============ */}
      <section className="py-28 lg:py-36 px-6 md:px-10 lg:px-16 xl:px-24 border-t border-border">
        <FadeIn className="max-w-[760px] mx-auto text-center">
          <span className="rule-pink mx-auto mb-8" />
          <h2 className="font-headline text-5xl lg:text-7xl mb-6">Come Say Hello</h2>
          <p className="font-body text-lg text-white/70 mb-10 max-w-lg mx-auto">
            We&apos;re looking for people who add to the room — not just people
            who want in it. Tell us who you are.
          </p>
          <Link href="/apply" className="btn-primary">
            Apply for Membership
          </Link>
        </FadeIn>
      </section>
    </PageShell>
  );
}
