"use client";

import { useState } from "react";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  full?: boolean;
}

export function LeadForm({
  fields,
  submitLabel,
  note,
}: {
  fields: Field[];
  submitLabel: string;
  note?: string;
}) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl border border-line bg-sage/60 p-8 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="mt-4 font-serif text-xl font-semibold text-ink">Thank you!</p>
        <p className="mt-2 text-ink/65">
          We&apos;ve received your details and a member of the YoYu team will be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      {fields.map((f) => (
        <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
          <label className="mb-1.5 block text-sm font-medium text-ink/80">
            {f.label}
            {f.required && <span className="text-brand"> *</span>}
          </label>
          {f.type === "textarea" ? (
            <textarea
              name={f.name}
              required={f.required}
              rows={5}
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-brand"
            />
          ) : f.type === "select" ? (
            <select
              name={f.name}
              required={f.required}
              defaultValue=""
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-brand"
            >
              <option value="" disabled>
                Please select…
              </option>
              {f.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={f.type ?? "text"}
              name={f.name}
              required={f.required}
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-brand"
            />
          )}
        </div>
      ))}

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          {submitLabel}
        </button>
        {note && <p className="mt-3 text-xs text-ink/50">{note}</p>}
      </div>
    </form>
  );
}
