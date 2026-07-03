import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about YoYu — how verification works, connecting with providers, and joining as a practitioner.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "What is YoYu?",
    a: "YoYu is a UK wellness platform that connects you with verified holistic practitioners across mind, body and spirit. Founded by doctors, we carefully verify every provider so you can choose with confidence.",
  },
  {
    q: "What does “verified” mean?",
    a: "Every professional on YoYu has had their qualifications and, where relevant, their professional registrations reviewed by our team. A green verified badge on a profile means those checks are complete.",
  },
  {
    q: "How do I find the right provider?",
    a: "Use the directory to filter by pillar (Mind, Body or Spirit), category, location, and whether you'd like to connect in person or online. You can also search by keyword — for example a service, concern, or a practitioner's name.",
  },
  {
    q: "Does it cost anything to use YoYu?",
    a: "Browsing the directory and connecting with practitioners through YoYu is free. Individual practitioners set their own fees for their services, which they'll discuss with you directly.",
  },
  {
    q: "Can I book sessions online?",
    a: "Many providers offer online sessions — look for the “Online” or “In person & online” label on their profile. To arrange a session, use the enquiry button on the provider's page.",
  },
  {
    q: "How do I join as a provider?",
    a: "If you're a qualified wellness professional, head to “Join as Provider”, tell us about your practice, and our team will guide you through verification and onboarding.",
  },
  {
    q: "Do you offer corporate wellness?",
    a: "Yes. YoYu works with teams, leaders and organizations on tailored wellness solutions. Get in touch via our Contact page to discuss corporate bookings.",
  },
  {
    q: "Is YoYu an emergency service?",
    a: "No. YoYu is not a crisis or emergency service. If you or someone else is in immediate danger, call 999. For urgent emotional support, you can call the Samaritans free on 116 123.",
  },
];

export default function FaqPage() {
  return (
    <div className="bg-sage/30">
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Help centre</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-ink">Frequently asked questions</h1>
          <p className="mt-3 text-ink/60">Everything you need to know about using YoYu.</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 sm:px-8 py-12">
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-white px-6 py-1 [&_summary]:list-none"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5">
                <span className="font-medium text-ink">{f.q}</span>
                <span className="shrink-0 text-brand transition-transform group-open:rotate-45">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 pr-8 leading-relaxed text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-cream/70 p-8 text-center">
          <p className="font-serif text-xl font-semibold text-ink">Still have a question?</p>
          <p className="mt-2 text-ink/65">We&apos;re happy to help — reach out to the YoYu team.</p>
          <ButtonLink href="/contact" className="mt-5">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
