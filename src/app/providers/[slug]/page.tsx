import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProviderBySlug, getRelatedProviders } from "@/lib/momen";
import { Photo, VerifiedBadge, ButtonLink } from "@/components/ui";
import { ProviderCard } from "@/components/ProviderCard";
import { connectionLabel } from "@/lib/constants";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const provider = await getProviderBySlug(slug);
  if (!provider) return { title: "Provider not found" };
  return {
    title: `${provider.name}${provider.tagline ? ` — ${provider.tagline}` : ""}`,
    description: provider.bio?.slice(0, 155) ?? undefined,
  };
}

function bulletList(raw?: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default async function ProviderPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const provider = await getProviderBySlug(slug);
  if (!provider) notFound();

  const categories = (provider.category_links ?? [])
    .map((l) => l.category)
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const locations = (provider.location_links ?? [])
    .map((l) => l.location)
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const related = await getRelatedProviders(
    categories.map((c) => c.slug),
    provider.id,
    3,
  );

  const services = bulletList(provider.services);
  const qualifications = bulletList(provider.qualifications);
  const registrations = bulletList(provider.professional_registrations);
  const primaryLocation =
    provider.location_text || locations[0]?.name || null;

  return (
    <div className="bg-sage/30">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-8">
        <Link href="/providers" className="text-sm text-ink/60 hover:text-ink">
          ← Back to providers
        </Link>
      </div>

      {/* Profile header */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8">
        <div className="overflow-hidden rounded-3xl border border-line bg-white">
          <div className="grid gap-0 md:grid-cols-[300px_1fr]">
            <div className="aspect-[4/5] w-full bg-sage-deep md:aspect-auto">
              <Photo
                src={provider.photo_url}
                name={provider.name}
                className="h-full w-full min-h-[280px]"
              />
            </div>
            <div className="p-7 sm:p-9">
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-3xl font-semibold text-ink">{provider.name}</h1>
                {provider.verified && <VerifiedBadge className="[&_svg]:h-6 [&_svg]:w-6" />}
              </div>
              {provider.tagline && (
                <p className="mt-1.5 text-lg text-brand">{provider.tagline}</p>
              )}

              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {primaryLocation && (
                  <Meta label="Location" value={primaryLocation} />
                )}
                {provider.connection && (
                  <Meta label="Connect" value={connectionLabel(provider.connection)} />
                )}
                {provider.languages && (
                  <Meta label="Languages" value={provider.languages} />
                )}
                {provider.verified && (
                  <Meta label="Status" value="Verified by YoYu" />
                )}
              </dl>

              {categories.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      href={`/providers?category=${c.slug}`}
                      className="rounded-full bg-sage px-3 py-1.5 text-xs font-medium text-brand hover:bg-sage-deep"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="space-y-8">
            {provider.bio && (
              <Section title="About">
                <p className="whitespace-pre-line leading-relaxed text-ink/80">{provider.bio}</p>
              </Section>
            )}

            {services.length > 0 && (
              <Section title="Services">
                <ul className="space-y-2">
                  {services.map((s, i) => (
                    <li key={i} className="flex gap-2.5 text-ink/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {qualifications.length > 0 && (
              <Section title="Qualifications">
                <ul className="space-y-2">
                  {qualifications.map((q, i) => (
                    <li key={i} className="flex gap-2.5 text-ink/80">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0 text-brand">
                        <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="font-serif text-lg font-semibold text-ink">Get in touch</p>
              <p className="mt-1.5 text-sm text-ink/60">
                Connect with {provider.name.split(" ")[0]} to find out more or book a session.
              </p>
              <ButtonLink href="/contact" className="mt-4 w-full">
                Enquire
              </ButtonLink>
            </div>

            {registrations.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                  Professional registrations
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink/75">
                  {registrations.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}

            {locations.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                  Areas served
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {locations.map((l) => (
                    <Link
                      key={l.id}
                      href={`/providers?location=${l.slug}`}
                      className="rounded-full bg-sage px-3 py-1 text-xs text-brand hover:bg-sage-deep"
                    >
                      {l.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-serif text-2xl font-semibold text-ink">Similar providers</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProviderCard key={p.id} provider={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-ink/45">{label}</dt>
      <dd className="mt-0.5 text-sm text-ink/85">{value}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-7">
      <h2 className="font-serif text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
