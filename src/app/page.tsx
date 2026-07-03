import Link from "next/link";
import { getHomeData, getLocations } from "@/lib/momen";
import { HeroSearch } from "@/components/HeroSearch";
import { CategoryColumns } from "@/components/CategoryColumns";
import { Carousel } from "@/components/Carousel";
import { ProviderCard } from "@/components/ProviderCard";
import { EventCard } from "@/components/EventCard";
import { BlogCard } from "@/components/BlogCard";
import { ButtonLink, SectionHeading } from "@/components/ui";

export default async function HomePage() {
  const [home, locations] = await Promise.all([getHomeData(), getLocations()]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep pt-28 pb-20 sm:pt-36 sm:pb-28 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(120% 90% at 80% -10%, #0a5a2e 0%, #063e22 45%, #032716 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cpath d='M60 10c25 20 30 55 0 100C30 65 35 30 60 10z' fill='%23ffffff'/%3E%3C/svg%3E\")",
            backgroundSize: "180px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Wellness, verified
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Connecting you to wellness professionals
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Discover verified holistic practitioners across the UK for your mind,
            body and spirit — a Japanese-inspired space for balance and calm.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/providers" variant="light">
              Find support
            </ButtonLink>
            <ButtonLink
              href="/join"
              variant="outline"
              className="border-white/40 text-white hover:border-white"
            >
              Join as a provider
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Verified banner */}
      <section className="mx-auto -mt-10 max-w-7xl px-5 sm:px-8">
        <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage text-brand">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="font-semibold text-ink">Verified professionals</p>
            <p className="text-sm text-ink/60">
              Built by clinicians. Every professional is carefully verified, so you
              can focus on what matters most: your wellbeing.
            </p>
          </div>
        </div>
      </section>

      {/* Explore by category */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-16">
        <SectionHeading
          eyebrow="Explore by category"
          title="Support for mind, body & spirit"
          intro="Browse three pillars of wellbeing and find the right kind of support for wherever you are on your journey."
        />
        <div className="mt-8">
          <CategoryColumns categories={home.categories} />
        </div>
      </section>

      {/* Corporate bookings */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-4">
        <Link
          href="/contact"
          className="group flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-deep p-7 text-white sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 21V7l9-4 9 4v14M3 21h18M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="font-semibold">Corporate bookings</p>
              <p className="text-sm text-white/70">
                Wellness solutions for teams, leaders &amp; organizations.
              </p>
            </div>
          </div>
          <span className="text-sm font-medium text-white/90 group-hover:underline">
            Enquire now →
          </span>
        </Link>
      </section>

      {/* Search panel */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <HeroSearch locations={locations} />
      </section>

      {/* Spotlight */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <SectionHeading eyebrow="✨ YoYu Spotlight" title="Featured verified providers" />
          <Link href="/providers" className="shrink-0 text-sm font-medium text-brand hover:underline">
            View all providers →
          </Link>
        </div>
        <Carousel>
          {home.spotlight.map((p) => (
            <div key={p.id} className="w-[240px] min-w-[240px] snap-start">
              <ProviderCard provider={p} />
            </div>
          ))}
        </Carousel>
      </section>

      {/* Why YoYu */}
      <section className="bg-cream/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <SectionHeading
            eyebrow="Why YoYu"
            title="Supporting your search — choose with confidence"
            center
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Clinician-founded",
                body: "Created by doctors Shaaz Ali and Naomi Stent to bridge clinical medicine and holistic wellness.",
                icon: "M12 2l2.4 7.4H22l-6 4.5 2.3 7.1L12 16.9 5.7 21l2.3-7.1-6-4.5h7.6z",
              },
              {
                title: "Every provider verified",
                body: "We carefully check qualifications and registrations so you can trust who you connect with.",
                icon: "M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Mind, body & spirit",
                body: "A whole-person approach — from therapy and nutrition to coaching and energy healing.",
                icon: "M12 21C7 17 4 13.5 4 9.5A4.5 4.5 0 0112 6a4.5 4.5 0 018 3.5C20 13.5 17 17 12 21z",
              },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-line bg-white p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-brand">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={f.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm text-ink/65 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {home.events.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <SectionHeading eyebrow="What's on" title="Upcoming events" />
            <Link href="/events" className="shrink-0 text-sm font-medium text-brand hover:underline">
              All events →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.events.slice(0, 3).map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}

      {/* YoYu Insights */}
      {home.posts.length > 0 && (
        <section className="bg-sage/50">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <SectionHeading eyebrow="YoYu Insights" title="From our blog" />
              <Link href="/blog" className="shrink-0 text-sm font-medium text-brand hover:underline">
                View all posts →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {home.posts.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="overflow-hidden rounded-3xl bg-brand-deep px-7 py-12 text-center text-white sm:px-12">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Wellness simplified, community amplified
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">
            Join our community of {home.providerCount}+ verified practitioners across
            {" "}{home.locationCount} UK locations, or subscribe for wellness insights.
          </p>
          <form className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-white/50"
            />
            <button
              type="submit"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/90"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
