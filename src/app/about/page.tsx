import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { FadeIn } from "@/components/motion/FadeIn";

const values = [
  {
    title: "Real Life First",
    description: "We gather in person — around tables, on rooftops, by the water. That's where friendships actually start.",
  },
  {
    title: "Curated, Not Crowded",
    description: "Small rooms on purpose. Fewer people, better conversations, and everyone there for a reason.",
  },
  {
    title: "Everyone Adds Something",
    description: "A perspective, an introduction, a good playlist, a great dinner guest. Members bring as much as they take.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="pt-36 lg:pt-44 pb-20 px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn onView={false}>
            <p className="font-caps text-pink">About West PPL</p>
            <h1 className="font-headline text-6xl lg:text-8xl mt-4">
              Not a Party.
              <br />
              A Room.
            </h1>
            <span className="rule-pink mt-6" />
            <p className="font-body text-lg text-white/70 mt-6 leading-relaxed max-w-xl">
              West PPL is a private, invitation-driven community — closer to a
              circle of friends than a members&apos; club. We bring curious,
              interesting people together, and give them good reasons to keep
              showing up.
            </p>
          </FadeIn>
          <FadeIn onView={false} delay={0.15} className="aspect-square relative">
            <Image
              src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1000"
              alt="City streets in black and white"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover grayscale"
              priority
            />
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 px-6 md:px-10 lg:px-16 xl:px-24 border-t border-border">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <FadeIn className="lg:col-span-4">
            <p className="font-caps text-pink">Why We Exist</p>
            <h2 className="font-headline text-4xl lg:text-5xl mt-4">
              The People You Meet Matter More
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-7 lg:col-start-6 font-body text-lg text-white/70 space-y-5 leading-relaxed">
            <p>
              Most cities have plenty of events and no shortage of people.
              What&apos;s harder to find is a real circle — people worth knowing,
              gathered on purpose, in rooms worth being in.
            </p>
            <p>
              West PPL started in Miami as exactly that: a way to bring
              interesting people together intentionally, instead of leaving it to
              chance. The gatherings are how we meet. The community — the
              friendships, the introductions, the trust — is the point.
            </p>
            <p>
              Miami is home. As the circle grows, we&apos;re gathering in New
              York and, before long, Los Angeles — carefully, and one good room
              at a time.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 px-6 md:px-10 lg:px-16 xl:px-24 bg-charcoal">
        <div className="max-w-[1400px] mx-auto">
          <FadeIn>
            <p className="font-caps text-pink">What We Believe</p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-10 md:gap-12 mt-10">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.08} className="border-t border-white/20 pt-6">
                <h3 className="font-headline text-3xl">{value.title}</h3>
                <p className="font-body text-white/65 mt-4">{value.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Story image + CTA */}
      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[60vw] lg:min-h-[70vh]">
          <Image
            src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200"
            alt="Friends gathered together"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover grayscale"
          />
        </div>
        <div className="flex flex-col justify-center px-6 md:px-10 lg:px-16 py-20">
          <FadeIn className="max-w-md">
            <h2 className="font-headline text-5xl lg:text-6xl">Sound Like You?</h2>
            <p className="font-body text-lg text-white/70 mt-6">
              We&apos;re always glad to meet interesting, curious people.
            </p>
            <Link href="/apply" className="btn-primary inline-flex items-center gap-2 mt-8">
              Apply for Membership
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageShell>
  );
}
