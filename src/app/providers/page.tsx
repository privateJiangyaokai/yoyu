import type { Metadata } from "next";
import { getProviders, getCategories, getLocations } from "@/lib/momen";
import { ProviderCard } from "@/components/ProviderCard";
import { ProviderFilters } from "@/components/ProviderFilters";
import { GROUPS } from "@/lib/constants";
import type { Group } from "@/lib/types";

export const metadata: Metadata = {
  title: "Wellness Providers",
  description:
    "Browse verified wellness providers across the UK — filter by pillar, category, location and how you'd like to connect.",
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ProvidersPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const active = {
    q: one(sp.q),
    group: one(sp.group),
    category: one(sp.category),
    location: one(sp.location),
    connection: one(sp.connection),
  };

  const [providers, categories, locations] = await Promise.all([
    getProviders({
      q: active.q,
      group: active.group,
      categorySlug: active.category,
      locationSlug: active.location,
      connection: active.connection,
    }),
    getCategories(),
    getLocations(),
  ]);

  const activeCategory = categories.find((c) => c.slug === active.category);
  const activeLocation = locations.find((l) => l.slug === active.location);
  const groupMeta = active.group ? GROUPS[active.group as Group] : undefined;

  const heading =
    activeCategory?.name ||
    groupMeta?.label ||
    "Wellness providers";

  return (
    <div className="bg-sage/30">
      {/* Page header */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Directory</p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-ink">{heading}</h1>
          <p className="mt-3 max-w-2xl text-ink/60">
            {activeLocation
              ? `Verified practitioners in ${activeLocation.name} and beyond.`
              : "Verified holistic practitioners for your mind, body and spirit — carefully checked so you can choose with confidence."}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <ProviderFilters categories={categories} locations={locations} active={active} />
          </aside>

          <div>
            <p className="mb-5 text-sm text-ink/60">
              {providers.length} {providers.length === 1 ? "provider" : "providers"}
              {active.q ? ` matching “${active.q}”` : ""}
            </p>

            {providers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center">
                <p className="font-serif text-xl text-ink">No providers found</p>
                <p className="mt-2 text-sm text-ink/60">
                  Try widening your search or clearing some filters.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {providers.map((p) => (
                  <ProviderCard key={p.id} provider={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
