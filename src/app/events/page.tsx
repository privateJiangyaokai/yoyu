import type { Metadata } from "next";
import Link from "next/link";
import { getEvents, getEventCategories } from "@/lib/momen";
import { EventCard } from "@/components/EventCard";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Wellness workshops, retreats and festivals across the UK — find your next in-person or online experience with YoYu.",
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const activeCat = one(sp.category);

  const [allEvents, categories] = await Promise.all([getEvents(), getEventCategories()]);

  const events = activeCat
    ? allEvents.filter((e) =>
        (e.category_links ?? []).some((l) => l.event_category?.slug === activeCat),
      )
    : allEvents;

  return (
    <div className="bg-sage/30">
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">What&apos;s on</p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Wellness events &amp; retreats
          </h1>
          <p className="mt-3 max-w-2xl text-ink/60">
            Workshops, retreats and festivals to nourish your mind, body and spirit —
            hosted in person across the UK and online.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        {/* Category filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            href="/events"
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
              !activeCat ? "bg-brand text-white" : "bg-white border border-line text-ink/70 hover:text-ink"
            }`}
          >
            All events
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/events?category=${c.slug}`}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                activeCat === c.slug
                  ? "bg-brand text-white"
                  : "bg-white border border-line text-ink/70 hover:text-ink"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        {events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center">
            <p className="font-serif text-xl text-ink">No events in this category yet</p>
            <p className="mt-2 text-sm text-ink/60">Check back soon or browse all events.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
