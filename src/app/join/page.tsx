import type { Metadata } from "next";
import { LeadForm, type Field } from "@/components/LeadForm";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Join as a Provider",
  description: "Join YoYu as a verified wellness professional and connect with clients across the UK who are looking for exactly what you offer.",
};

const BENEFITS = [
  {
    title: "Reach the right clients",
    body: "Get discovered by people actively searching for your speciality, in your area or online.",
  },
  {
    title: "Stand out as verified",
    body: "Earn the YoYu verified badge and build instant trust with prospective clients.",
  },
  {
    title: "A profile that shines",
    body: "Showcase your services, qualifications and story on a beautiful, professional profile.",
  },
  {
    title: "Part of a community",
    body: "Join a curated network of clinicians and holistic practitioners who share your values.",
  },
];

const FIELDS: Field[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  {
    name: "pillar",
    label: "Primary pillar",
    type: "select",
    required: true,
    options: ["Mind", "Body", "Spirit"],
  },
  { name: "profession", label: "Profession / speciality", required: true },
  { name: "location", label: "Location", full: true },
  { name: "website", label: "Website or social link", full: true },
  { name: "about", label: "Tell us about your practice", type: "textarea", required: true },
];

export default function JoinPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-deep pt-28 pb-16 text-white">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "radial-gradient(120% 90% at 80% -10%, #0a5a2e 0%, #063e22 50%, #032716 100%)" }}
        />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">For practitioners</p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl sm:text-5xl font-semibold leading-tight">
            Join YoYu as a wellness provider
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Connect with clients across the UK who are looking for exactly what you offer — and become
            part of a trusted, verified community.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <SectionHeading eyebrow="Why join" title="Grow your practice with YoYu" center />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex gap-4 rounded-2xl border border-line bg-white p-6">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage text-brand">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">{b.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">{b.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream/60">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-semibold text-ink">Apply to join</h2>
            <p className="mt-3 text-ink/60">
              Tell us about your practice and our team will be in touch about verification.
            </p>
          </div>
          <div className="mt-8 rounded-3xl border border-line bg-white p-7 sm:p-9">
            <LeadForm
              fields={FIELDS}
              submitLabel="Submit application"
              note="Applications are reviewed by the YoYu team. Verification helps us keep the community trustworthy."
            />
          </div>
        </div>
      </section>
    </>
  );
}
