import Link from "next/link";
import type { ReactNode } from "react";

export function VerifiedBadge({ className = "" }: { className?: string }) {
  return (
    <span
      title="Verified by YoYu"
      className={`inline-flex items-center justify-center text-brand ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified">
        <path d="M12 1.6l2.3 1.7 2.85-.1 1 2.68 2.35 1.6-.85 2.72.85 2.72-2.35 1.6-1 2.68-2.85-.1L12 22.4l-2.3-1.7-2.85.1-1-2.68-2.35-1.6.85-2.72-.85-2.72 2.35-1.6 1-2.68 2.85.1L12 1.6z" />
        <path d="M10.6 14.6l-2.2-2.2-1.3 1.3 3.5 3.5 6-6-1.3-1.3z" fill="#fff" />
      </svg>
    </span>
  );
}

/** Image with graceful initials fallback for missing/broken photos. */
export function Photo({
  src,
  name,
  className = "",
  rounded = "",
}: {
  src?: string | null;
  name: string;
  className?: string;
  rounded?: string;
}) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (src) {
    // Plain <img>: provider photos are hosted on arbitrary WP domains.
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={name}
        loading="lazy"
        className={`object-cover ${rounded} ${className}`}
      />
    );
  }
  return (
    <div
      className={`flex items-center justify-center bg-sage-deep text-brand/70 font-serif ${rounded} ${className}`}
    >
      <span className="text-2xl">{initials}</span>
    </div>
  );
}

export function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors";
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    outline: "border border-ink/20 text-ink hover:border-ink/40",
    light: "bg-white text-ink hover:bg-white/90",
  }[variant];
  const cls = `${base} ${styles} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>
      )}
      <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
        {title}
      </h2>
      {intro && <p className="mt-4 text-ink/70 leading-relaxed">{intro}</p>}
    </div>
  );
}
