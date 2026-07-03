export type Group = "MIND" | "BODY" | "SPIRIT";

export interface Category {
  id: number;
  slug: string;
  name: string;
  group: Group | null;
  description: string | null;
  parent_category_id: number | null;
}

export interface Location {
  id: number;
  slug: string;
  name: string;
  region: string | null;
}

export interface EventCategory {
  id: number;
  slug: string;
  name: string;
}

export interface Author {
  id: number;
  slug: string | null;
  name: string;
}

export interface Provider {
  id: number;
  slug: string;
  name: string;
  tagline: string | null;
  bio: string | null;
  connection: string | null; // IN_PERSON | ONLINE | BOTH
  languages: string | null;
  verified: boolean;
  verified_for: string | null;
  services: string | null;
  qualifications: string | null;
  professional_registrations: string | null;
  location_text: string | null;
  photo_url: string | null;
  category_links?: { category: Category | null }[];
  location_links?: { location: Location | null }[];
}

export interface WellnessEvent {
  id: number;
  slug: string;
  title: string;
  description: string | null;
  date_text: string | null;
  time_text: string | null;
  venue: string | null;
  address: string | null;
  format: string | null; // IN_PERSON | ONLINE
  price_text: string | null;
  booking_link: string | null;
  photo_url: string | null;
  organizer?: { id: number; name: string; slug: string } | null;
  location?: { id: number; name: string; slug: string } | null;
  category_links?: { event_category: EventCategory | null }[];
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  published_date: string | null;
  photo_url: string | null;
  author?: Author | null;
}
