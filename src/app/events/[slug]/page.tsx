import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEventBySlug } from "@/lib/momen";
import { Photo, ButtonLink, Pill } from "@/components/ui";
import { formatLabel } from "@/lib/constants";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  return {
    title: event.title,
    description: event.description?.slice(0, 155) ?? undefined,
  };
}

export default async function EventPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const categories = (event.category_links ?? [])
    .map((l) => l.event_category)
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const place = event.venue || event.location?.name || null;

  return (
    <div className="bg-sage/30 pb-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-8">
        <Link href="/events" className="text-sm text-ink/60 hover:text-ink">
          ← Back to events
        </Link>
      </div>

      <article className="mx-auto max-w-5xl px-5 sm:px-8 py-8">
        <div className="overflow-hidden rounded-3xl border border-line bg-white">
          <div className="aspect-[16/9] w-full bg-sage-deep">
            <Photo src={event.photo_url} name={event.title} className="h-full w-full" />
          </div>
          <div className="p-7 sm:p-10">
            <div className="flex flex-wrap gap-2">
              {event.format && (
                <Pill className="bg-sage text-brand">{formatLabel(event.format)}</Pill>
              )}
              {categories.map((c) => (
                <Pill key={c.id} className="bg-cream text-ink/70">
                  {c.name}
                </Pill>
              ))}
            </div>

            <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-ink">
              {event.title}
            </h1>

            <div className="mt-6 grid gap-5 rounded-2xl bg-sage/50 p-6 sm:grid-cols-2">
              {(event.date_text || event.time_text) && (
                <InfoRow
                  icon="M8 2v3M16 2v3M3.5 9h17M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z"
                  label="When"
                  value={[event.date_text, event.time_text].filter(Boolean).join(" · ")}
                />
              )}
              {place && (
                <InfoRow
                  icon="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z"
                  label="Where"
                  value={place}
                  sub={event.address ?? undefined}
                />
              )}
              {event.organizer && (
                <InfoRow
                  icon="M16 14a4 4 0 10-8 0M12 10a3 3 0 100-6 3 3 0 000 6z M4 20c0-3 3.6-5 8-5s8 2 8 5"
                  label="Organiser"
                  value={event.organizer.name}
                />
              )}
              {event.price_text && (
                <InfoRow
                  icon="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"
                  label="Price"
                  value={event.price_text}
                />
              )}
            </div>

            {event.description && (
              <div className="mt-8">
                <h2 className="font-serif text-xl font-semibold text-ink">About this event</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-ink/80">
                  {event.description}
                </p>
              </div>
            )}

            {event.booking_link && (
              <div className="mt-8">
                <ButtonLink href={event.booking_link} external>
                  Book your place →
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  sub,
}: {
  icon: string;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d={icon} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink/45">{label}</p>
        <p className="text-ink/85">{value}</p>
        {sub && <p className="text-sm text-ink/55">{sub}</p>}
      </div>
    </div>
  );
}
