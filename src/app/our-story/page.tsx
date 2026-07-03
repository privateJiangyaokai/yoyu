import type { Metadata } from "next";
import { ButtonLink, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "YoYu was founded by doctors Shaaz Ali and Naomi Stent to bridge clinical medicine and holistic wellness. Discover the space and balance behind our name.",
};

const VALUES = [
  {
    title: "Trust through verification",
    body: "Every practitioner on YoYu is carefully checked, so you can choose with genuine confidence.",
  },
  {
    title: "Whole-person wellbeing",
    body: "We hold space for mind, body and spirit — because true wellness is never one-dimensional.",
  },
  {
    title: "Clinical meets holistic",
    body: "Founded by doctors, YoYu bridges evidence-based medicine and holistic care.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-deep pt-28 pb-16 text-white">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "radial-gradient(120% 90% at 20% -10%, #0a5a2e 0%, #063e22 50%, #032716 100%)" }}
        />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Our story</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold leading-tight">
            Space, balance &amp; better wellbeing
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
            <span className="font-serif italic">YoYu</span> takes its name from the Japanese idea of
            {" "}<span className="font-serif italic">yoyū</span> — having room to breathe, a sense of
            space and calm. It&apos;s the feeling we want every wellness journey to begin with.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16">
        <SectionHeading eyebrow="Why we started" title="Bridging clinical care and holistic wellness" />
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
          <p>
            YoYu was founded by doctors <strong>Shaaz Ali</strong> and <strong>Naomi Stent</strong>,
            who saw first-hand how often people fall through the gap between conventional medicine and
            holistic wellbeing. Patients wanted support that treated them as whole people — but finding
            trustworthy, qualified practitioners was confusing and time-consuming.
          </p>
          <p>
            So they built YoYu: a carefully curated platform that connects you with verified wellness
            professionals across the UK. Every provider is checked, so the hard part — knowing who to
            trust — is already done. You&apos;re free to focus on what matters most: your wellbeing.
          </p>
        </div>
      </section>

      <section className="bg-cream/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
          <SectionHeading eyebrow="Founders" title="Doctors on a mission" center />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              { name: "Dr Shaaz Ali", role: "Co-founder", initials: "SA" },
              { name: "Dr Naomi Stent", role: "Co-founder", initials: "NS" },
            ].map((f) => (
              <div key={f.name} className="flex items-center gap-5 rounded-2xl border border-line bg-white p-6">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-sage-deep font-serif text-xl text-brand">
                  {f.initials}
                </span>
                <div>
                  <p className="font-serif text-xl font-semibold text-ink">{f.name}</p>
                  <p className="text-ink/60">{f.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <SectionHeading eyebrow="What we value" title="The principles behind YoYu" center />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-line bg-white p-7">
              <h3 className="font-serif text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <div className="rounded-3xl bg-brand-deep px-7 py-12 text-center text-white">
          <h2 className="font-serif text-3xl font-semibold">Ready to find your support?</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/75">
            Browse verified wellness professionals, or join YoYu as a practitioner.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/providers" variant="light">
              Find support
            </ButtonLink>
            <ButtonLink href="/join" variant="outline" className="border-white/40 text-white hover:border-white">
              Join as a provider
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
