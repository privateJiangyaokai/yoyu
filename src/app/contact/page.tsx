import type { Metadata } from "next";
import { LeadForm, type Field } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the YoYu team — general enquiries, corporate wellness bookings and provider support.",
};

const FIELDS: Field[] = [
  { name: "name", label: "Your name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  {
    name: "reason",
    label: "What can we help with?",
    type: "select",
    required: true,
    options: ["General enquiry", "Corporate bookings", "Provider support", "Feedback"],
    full: true,
  },
  { name: "message", label: "Message", type: "textarea", required: true },
];

export default function ContactPage() {
  return (
    <div className="bg-sage/30">
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Contact</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-ink">Get in touch</h1>
          <p className="mt-3 max-w-xl text-ink/60">
            Whether you&apos;re looking for support, planning a corporate wellness programme, or a
            provider with a question — we&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="rounded-3xl border border-line bg-white p-7 sm:p-9">
            <LeadForm
              fields={FIELDS}
              submitLabel="Send message"
              note="By submitting you agree to be contacted by the YoYu team. We'll never share your details."
            />
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl bg-brand-deep p-6 text-white">
              <p className="font-serif text-lg font-semibold">Corporate bookings</p>
              <p className="mt-2 text-sm text-white/75">
                Wellness solutions for teams, leaders &amp; organizations — from workshops to ongoing
                programmes.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="font-semibold text-ink">Need urgent help?</p>
              <p className="mt-2 text-sm text-ink/65 leading-relaxed">
                YoYu isn&apos;t an emergency service. In a crisis call <strong>999</strong>, or the
                Samaritans free on <strong>116&nbsp;123</strong>.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="font-semibold text-ink">Prefer email?</p>
              <p className="mt-2 text-sm text-ink/65">
                Reach us at{" "}
                <span className="text-brand">hello@yoyu.life</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
