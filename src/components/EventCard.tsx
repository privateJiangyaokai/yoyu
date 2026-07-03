import Link from "next/link";
import type { WellnessEvent } from "@/lib/types";
import { Photo, Pill } from "./ui";
import { formatLabel } from "@/lib/constants";

export function EventCard({ event }: { event: WellnessEvent }) {
  const place = event.venue || event.location?.name || event.address || null;
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sage-deep">
        <Photo
          src={event.photo_url}
          name={event.title}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {event.format && (
          <div className="absolute left-3 top-3">
            <Pill className="bg-white/90 text-ink backdrop-blur">{formatLabel(event.format)}</Pill>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {event.date_text && (
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">
            {event.date_text}
            {event.time_text ? ` · ${event.time_text}` : ""}
          </p>
        )}
        <h3 className="mt-2 font-serif text-lg font-semibold text-ink leading-snug">
          {event.title}
        </h3>
        {place && (
          <p className="mt-1.5 inline-flex items-center gap-1 text-sm text-ink/60">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {place}
          </p>
        )}
        <span className="mt-auto pt-4 text-sm font-medium text-brand group-hover:underline">
          View details →
        </span>
      </div>
    </Link>
  );
}
