import Link from "next/link";
import type { Provider } from "@/lib/types";
import { Photo, VerifiedBadge } from "./ui";
import { connectionLabel } from "@/lib/constants";

export function ProviderCard({ provider }: { provider: Provider }) {
  const categories = (provider.category_links ?? [])
    .map((l) => l.category?.name)
    .filter(Boolean)
    .slice(0, 2);
  const location =
    provider.location_text ||
    provider.location_links?.[0]?.location?.name ||
    null;

  return (
    <Link
      href={`/providers/${provider.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="aspect-[4/5] w-full overflow-hidden bg-sage-deep">
        <Photo
          src={provider.photo_url}
          name={provider.name}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-1.5">
          <h3 className="font-medium text-ink leading-tight">{provider.name}</h3>
          {provider.verified && <VerifiedBadge />}
        </div>
        {provider.tagline && (
          <p className="mt-1 text-sm text-ink/60 line-clamp-2">{provider.tagline}</p>
        )}
        <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/50">
          {location && (
            <span className="inline-flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {location}
            </span>
          )}
          {provider.connection && <span>{connectionLabel(provider.connection)}</span>}
        </div>
        {categories.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full bg-sage px-2.5 py-1 text-[11px] text-brand"
              >
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
