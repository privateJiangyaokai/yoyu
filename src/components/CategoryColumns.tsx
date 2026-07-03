import Link from "next/link";
import type { Category } from "@/lib/types";
import { GROUP_ORDER, GROUPS } from "@/lib/constants";

export function CategoryColumns({ categories }: { categories: Category[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {GROUP_ORDER.map((g) => {
        const meta = GROUPS[g];
        const children = categories.filter(
          (c) => c.group === g && c.parent_category_id != null,
        );
        return (
          <div key={g} className={`rounded-2xl ${meta.bg} p-5`}>
            <div className="flex items-baseline gap-2">
              <h3 className={`font-serif text-xl font-semibold ${meta.text}`}>{meta.label}</h3>
            </div>
            <p className="mt-0.5 text-sm text-ink/55">{meta.blurb}</p>
            <ul className="mt-4 space-y-1">
              {children.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/providers?category=${c.slug}`}
                    className="group flex items-center justify-between rounded-lg bg-white/60 px-3 py-2.5 text-sm text-ink transition-colors hover:bg-white"
                  >
                    <span>{c.name}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-ink/30 transition-transform group-hover:translate-x-0.5"
                    >
                      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
