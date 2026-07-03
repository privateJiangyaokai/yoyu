import type { Group } from "./types";

export const NAV_LINKS = [
  { href: "/providers", label: "Wellness Providers" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/our-story", label: "Our Story" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_LEGAL = [
  "Provider Agreement",
  "Terms and Conditions",
  "DPA",
  "Cookie Policy",
  "Privacy Policy",
];

export interface GroupMeta {
  key: Group;
  label: string;
  blurb: string;
  /** tailwind text colour class for the accent */
  text: string;
  /** tailwind bg colour class for the card */
  bg: string;
  dot: string;
}

export const GROUPS: Record<Group, GroupMeta> = {
  MIND: {
    key: "MIND",
    label: "Mind",
    blurb: "Support for your mental wellbeing",
    text: "text-mind",
    bg: "bg-cream",
    dot: "bg-mind",
  },
  BODY: {
    key: "BODY",
    label: "Body",
    blurb: "Support for your physical wellbeing",
    text: "text-body",
    bg: "bg-sage",
    dot: "bg-body",
  },
  SPIRIT: {
    key: "SPIRIT",
    label: "Spirit",
    blurb: "Support for your spiritual wellbeing",
    text: "text-spirit",
    bg: "bg-lavender",
    dot: "bg-spirit",
  },
};

export const GROUP_ORDER: Group[] = ["MIND", "BODY", "SPIRIT"];

export function connectionLabel(c?: string | null): string {
  switch (c) {
    case "IN_PERSON":
      return "In person";
    case "ONLINE":
      return "Online";
    case "BOTH":
      return "In person & online";
    default:
      return "";
  }
}

export function formatLabel(f?: string | null): string {
  switch (f) {
    case "IN_PERSON":
      return "In person";
    case "ONLINE":
      return "Online";
    default:
      return f ?? "";
  }
}
