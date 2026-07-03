"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Location } from "@/lib/types";

const CONNECTIONS = [
  { value: "IN_PERSON", label: "In-person" },
  { value: "ONLINE", label: "Online" },
  { value: "BOTH", label: "Both" },
] as const;

export function HeroSearch({ locations }: { locations: Location[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [connection, setConnection] = useState<string>("BOTH");
  const [location, setLocation] = useState<string>("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (connection && connection !== "BOTH") params.set("connection", connection);
    if (location) params.set("location", location);
    router.push(`/providers${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-4 rounded-2xl border border-line bg-cream/70 p-5 sm:p-6 md:grid-cols-[1.4fr_auto_1fr_auto] md:items-end"
    >
      <label className="block text-left">
        <span className="mb-1.5 block text-xs font-semibold text-ink/70">Search by keyword</span>
        <div className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink/40">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. stress, sleep, coach name…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink/40"
          />
        </div>
      </label>

      <div className="block text-left">
        <span className="mb-1.5 block text-xs font-semibold text-ink/70">How would you like to connect?</span>
        <div className="inline-flex rounded-full border border-line bg-white p-1">
          {CONNECTIONS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setConnection(c.value)}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                connection === c.value ? "bg-brand text-white" : "text-ink/70 hover:text-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <label className="block text-left">
        <span className="mb-1.5 block text-xs font-semibold text-ink/70">Location</span>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none"
        >
          <option value="">City or county</option>
          {locations.map((l) => (
            <option key={l.id} value={l.slug}>
              {l.name}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Find support
      </button>
    </form>
  );
}
