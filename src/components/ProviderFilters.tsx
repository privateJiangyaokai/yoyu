"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Category, Location } from "@/lib/types";
import { GROUP_ORDER, GROUPS } from "@/lib/constants";

export interface ActiveFilters {
  q?: string;
  group?: string;
  category?: string;
  location?: string;
  connection?: string;
}

const CONNECTIONS = [
  { value: "", label: "Any" },
  { value: "IN_PERSON", label: "In-person" },
  { value: "ONLINE", label: "Online" },
];

export function ProviderFilters({
  categories,
  locations,
  active,
}: {
  categories: Category[];
  locations: Location[];
  active: ActiveFilters;
}) {
  const router = useRouter();
  const [q, setQ] = useState(active.q ?? "");
  const [open, setOpen] = useState(false);

  function apply(next: ActiveFilters) {
    const merged = { q, ...active, ...next };
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(merged)) {
      if (v) params.set(k, String(v));
    }
    router.push(`/providers${params.toString() ? `?${params}` : ""}`);
  }

  const hasFilters = Boolean(
    active.q || active.group || active.category || active.location || active.connection,
  );

  const subcategories = categories.filter((c) => c.parent_category_id != null);

  const body = (
    <div className="space-y-7">
      {/* Keyword */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          apply({ q });
        }}
      >
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink/50">
          Search
        </label>
        <div className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink/40">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Name, service…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink/40"
          />
        </div>
      </form>

      {/* Pillars */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/50">Pillar</p>
        <div className="flex flex-wrap gap-2">
          {GROUP_ORDER.map((g) => {
            const on = active.group === g;
            return (
              <button
                key={g}
                onClick={() => apply({ group: on ? "" : g, category: "" })}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  on ? "bg-brand text-white" : "bg-sage text-ink/70 hover:text-ink"
                }`}
              >
                {GROUPS[g].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink/50">
          Category
        </label>
        <select
          value={active.category ?? ""}
          onChange={(e) => apply({ category: e.target.value, group: "" })}
          className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none"
        >
          <option value="">All categories</option>
          {subcategories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Location */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink/50">
          Location
        </label>
        <select
          value={active.location ?? ""}
          onChange={(e) => apply({ location: e.target.value })}
          className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none"
        >
          <option value="">Anywhere</option>
          {locations.map((l) => (
            <option key={l.id} value={l.slug}>
              {l.name}
            </option>
          ))}
        </select>
      </div>

      {/* Connection */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/50">
          How to connect
        </p>
        <div className="inline-flex rounded-full border border-line bg-white p-1">
          {CONNECTIONS.map((c) => {
            const on = (active.connection ?? "") === c.value;
            return (
              <button
                key={c.value || "any"}
                onClick={() => apply({ connection: c.value })}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  on ? "bg-brand text-white" : "text-ink/70 hover:text-ink"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={() => router.push("/providers")}
          className="text-sm font-medium text-brand hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium lg:hidden"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
        </svg>
        Filters{hasFilters ? " ·" : ""}
      </button>

      <div className={`${open ? "block" : "hidden"} lg:block`}>{body}</div>
    </>
  );
}
