import type {
  Provider,
  WellnessEvent,
  BlogPost,
  Category,
  Location,
  EventCategory,
} from "./types";

const ENDPOINT =
  process.env.NEXT_PUBLIC_MOMEN_ENDPOINT ??
  "https://villa.momen.app/zero/KrABb5M5nmE/api/graphql-v2";

/**
 * Minimal GraphQL client for the Momen runtime backend.
 * Requests use the anonymous role (no auth header) — all public
 * directory data is readable anonymously.
 *
 * NOTE: this backend uses the Hasura-style *field-first* `where` pattern,
 * e.g. { slug: { _eq: "x" } } and relation filters { rel: { col: { _eq } } }.
 */
export async function momenFetch<T>(
  query: string,
  variables?: Record<string, unknown>,
  revalidate = 300,
): Promise<T> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`Momen request failed: ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) {
    throw new Error(`GraphQL error: ${json.errors.map((e) => e.message).join("; ")}`);
  }
  return json.data as T;
}

/* ------------------------------------------------------------------ */
/* Fragments                                                           */
/* ------------------------------------------------------------------ */

const PROVIDER_CARD = `
  id slug name tagline verified languages connection location_text photo_url
  category_links { category { id name slug group } }
  location_links { location { id name slug } }
`;

const PROVIDER_FULL = `
  id slug name tagline bio verified verified_for languages connection
  services qualifications professional_registrations location_text photo_url
  category_links { category { id name slug group } }
  location_links { location { id name slug } }
`;

const EVENT_FULL = `
  id slug title description date_text time_text venue address format
  price_text booking_link photo_url
  organizer { id name slug }
  location { id name slug }
  category_links { event_category { id name slug } }
`;

const POST_FULL = `
  id slug title excerpt content published_date photo_url
  author { id name slug }
`;

/* ------------------------------------------------------------------ */
/* Reference data                                                      */
/* ------------------------------------------------------------------ */

export async function getCategories(): Promise<Category[]> {
  const d = await momenFetch<{ category: Category[] }>(
    `query { category(order_by:{id:asc}) { id slug name group description parent_category_id } }`,
  );
  return d.category;
}

export async function getLocations(): Promise<Location[]> {
  const d = await momenFetch<{ location: Location[] }>(
    `query { location(order_by:{name:asc}) { id slug name region } }`,
  );
  return d.location;
}

export async function getEventCategories(): Promise<EventCategory[]> {
  const d = await momenFetch<{ event_category: EventCategory[] }>(
    `query { event_category(order_by:{id:asc}) { id slug name } }`,
  );
  return d.event_category;
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export interface HomeData {
  spotlight: Provider[];
  events: WellnessEvent[];
  posts: BlogPost[];
  categories: Category[];
  providerCount: number;
  locationCount: number;
  eventCount: number;
}

export async function getHomeData(): Promise<HomeData> {
  const d = await momenFetch<{
    spotlight: Provider[];
    event: WellnessEvent[];
    blog_post: BlogPost[];
    category: Category[];
    provider_aggregate: { aggregate: { count: number } };
    location_aggregate: { aggregate: { count: number } };
    event_aggregate: { aggregate: { count: number } };
  }>(`query {
    spotlight: provider(where:{verified:{_eq:true}}, order_by:{id:asc}, limit:12) { ${PROVIDER_CARD} }
    event(order_by:{id:asc}, limit:6) { ${EVENT_FULL} }
    blog_post(order_by:{id:desc}, limit:3) { ${POST_FULL} }
    category(order_by:{id:asc}) { id slug name group description parent_category_id }
    provider_aggregate { aggregate { count } }
    location_aggregate { aggregate { count } }
    event_aggregate { aggregate { count } }
  }`);

  return {
    spotlight: d.spotlight,
    events: d.event,
    posts: d.blog_post,
    categories: d.category,
    providerCount: d.provider_aggregate.aggregate.count,
    locationCount: d.location_aggregate.aggregate.count,
    eventCount: d.event_aggregate.aggregate.count,
  };
}

/* ------------------------------------------------------------------ */
/* Providers                                                           */
/* ------------------------------------------------------------------ */

export interface ProviderQuery {
  q?: string;
  categorySlug?: string;
  locationSlug?: string;
  connection?: string; // IN_PERSON | ONLINE | BOTH
  group?: string; // MIND | BODY | SPIRIT
}

type BoolExp = Record<string, unknown>;

function buildProviderWhere(params: ProviderQuery): BoolExp | undefined {
  const and: BoolExp[] = [];

  if (params.q?.trim()) {
    const like = `%${params.q.trim()}%`;
    and.push({
      _or: [
        { name: { _ilike: like } },
        { tagline: { _ilike: like } },
        { services: { _ilike: like } },
        { bio: { _ilike: like } },
        { location_text: { _ilike: like } },
      ],
    });
  }
  if (params.categorySlug) {
    and.push({ category_links: { category: { slug: { _eq: params.categorySlug } } } });
  }
  if (params.group) {
    and.push({ category_links: { category: { group: { _eq: params.group } } } });
  }
  if (params.locationSlug) {
    and.push({ location_links: { location: { slug: { _eq: params.locationSlug } } } });
  }
  if (params.connection && params.connection !== "BOTH") {
    // A provider offering BOTH satisfies either an in-person or online filter.
    and.push({
      _or: [{ connection: { _eq: params.connection } }, { connection: { _eq: "BOTH" } }],
    });
  }

  return and.length ? { _and: and } : undefined;
}

export async function getProviders(params: ProviderQuery = {}): Promise<Provider[]> {
  const where = buildProviderWhere(params);
  const d = await momenFetch<{ provider: Provider[] }>(
    `query($where: provider_bool_exp) {
      provider(where: $where, order_by:{verified:desc, id:asc}) { ${PROVIDER_CARD} }
    }`,
    { where: where ?? {} },
    60,
  );
  return d.provider;
}

export async function getProviderBySlug(slug: string): Promise<Provider | null> {
  const d = await momenFetch<{ provider: Provider[] }>(
    `query($slug: String!) {
      provider(where:{ slug:{ _eq:$slug } }, limit:1) { ${PROVIDER_FULL} }
    }`,
    { slug },
  );
  return d.provider[0] ?? null;
}

export async function getRelatedProviders(
  categorySlugs: string[],
  excludeId: number,
  limit = 3,
): Promise<Provider[]> {
  if (!categorySlugs.length) return [];
  const d = await momenFetch<{ provider: Provider[] }>(
    `query($where: provider_bool_exp, $limit: Int!) {
      provider(where: $where, order_by:{verified:desc, id:asc}, limit:$limit) { ${PROVIDER_CARD} }
    }`,
    {
      where: {
        _and: [
          { category_links: { category: { slug: { _in: categorySlugs } } } },
          { id: { _neq: excludeId } },
        ],
      },
      limit,
    },
  );
  return d.provider;
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

export async function getEvents(): Promise<WellnessEvent[]> {
  const d = await momenFetch<{ event: WellnessEvent[] }>(
    `query { event(order_by:{id:asc}) { ${EVENT_FULL} } }`,
  );
  return d.event;
}

export async function getEventBySlug(slug: string): Promise<WellnessEvent | null> {
  const d = await momenFetch<{ event: WellnessEvent[] }>(
    `query($slug: String!) { event(where:{ slug:{ _eq:$slug } }, limit:1) { ${EVENT_FULL} } }`,
    { slug },
  );
  return d.event[0] ?? null;
}

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export async function getBlogPosts(): Promise<BlogPost[]> {
  const d = await momenFetch<{ blog_post: BlogPost[] }>(
    `query { blog_post(order_by:{id:desc}) { ${POST_FULL} } }`,
  );
  return d.blog_post;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const d = await momenFetch<{ blog_post: BlogPost[] }>(
    `query($slug: String!) { blog_post(where:{ slug:{ _eq:$slug } }, limit:1) { ${POST_FULL} } }`,
    { slug },
  );
  return d.blog_post[0] ?? null;
}
