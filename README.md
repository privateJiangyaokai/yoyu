# YoYu

A frontend clone of [yoyu.life](https://yoyu.life/) — a UK wellness practitioner directory
connecting people with verified holistic professionals across **Mind, Body & Spirit**.

Built with **Next.js (App Router) + React + TypeScript + Tailwind CSS v4**, backed by a
[Momen](https://momen.app) headless GraphQL backend. All directory content (providers, events,
blog posts, categories, locations) is fetched live from the Momen runtime API using the public
(anonymous) role — no secrets in the browser.

## Features

- **Home** — hero, Mind/Body/Spirit category explorer, provider spotlight carousel, upcoming
  events, blog insights, and a keyword/location/connection search.
- **Wellness Providers** — full directory with pillar, category, location and connection filters,
  plus rich provider profiles (bio, services, qualifications, registrations, verified badge,
  similar providers).
- **Events** — workshops & retreats with category filtering and detail pages (date, venue,
  format, organiser, booking link).
- **Blog** — YoYu Insights list and article pages.
- **Our Story · FAQ · Contact · Join as Provider** — static/marketing pages with working
  client-side enquiry forms.

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Server Components) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Fonts | Geist (UI) · Fraunces (serif display) |
| Backend | Momen GraphQL (anonymous role) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

To point at a different Momen backend, set:

```bash
NEXT_PUBLIC_MOMEN_ENDPOINT="https://villa.momen.app/zero/<projectExId>/api/graphql-v2"
```

(Defaults to the YoYu project if unset.)

## Deploy on Vercel

The easiest way to deploy is with the [Vercel Platform](https://vercel.com/new) from the creators
of Next.js.

1. Push this repo to GitHub (already done).
2. In Vercel, **Add New → Project** and import `privateJiangyaokai/yoyu`.
3. Framework preset is auto-detected as **Next.js** — no build config changes needed
   (build: `next build`, output handled automatically).
4. (Optional) Add an environment variable `NEXT_PUBLIC_MOMEN_ENDPOINT` to point at a specific
   Momen backend; otherwise it defaults to the YoYu project.
5. **Deploy.** Vercel gives you a production URL and a preview deployment for every push.

See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying)
for other hosting options.

## Project structure

```
src/
  app/            # routes: home, providers, events, blog, our-story, faq, contact, join
  components/     # Header, Footer, cards, filters, carousel, forms, shared UI
  lib/
    momen.ts      # GraphQL client + typed queries (field-first Hasura-style `where`)
    types.ts      # data model types
    constants.ts  # nav, pillar metadata, labels
```

## Notes

- Provider/event/blog imagery is served from the original WordPress-hosted URLs.
- The Momen data model exposes 13 tables; relationship fields use snake_case
  (`category_links`, `location_links`, `organizer`, `author`, …).

---

This is an educational reimplementation of the YoYu frontend. YoYu branding and content belong to
their respective owners.
