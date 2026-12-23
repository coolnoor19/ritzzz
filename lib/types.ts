export type RunDistance = "3K" | "5K" | "7K" | "10K";

export type RunCategory = "weekend" | "weekday" | "free" | "paid";

export interface PriceTier {
  name: "Early Bird" | "Regular" | "Late";
  price: number;
}

export interface Run {
  id: string;
  title: string;
  description: string;
  /** ISO date, e.g. 2027-01-10 */
  date: string;
  /** Display time, e.g. 6:00 AM */
  time: string;
  location: string;
  city: string;
  image: string;
  distances: RunDistance[];
  /** Base price in INR. 0 = free. */
  price: number;
  tiers: PriceTier[];
  capacity: number;
  booked: number;
  isWeekend: boolean;
  organizerId: string;
  included: string[];
  rules: string[];
  schedule: { time: string; label: string }[];
}

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  image: string;
  instagram: string;
}

export interface ClubEvent {
  id: string;
  title: string;
  tagline: string;
  date: string;
  location: string;
  image: string;
  price: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface Step {
  title: string;
  description: string;
  icon: "search" | "ticket" | "footprints";
}

export interface Activity {
  id: string;
  label: string;
  images: { src: string; alt: string }[];
}

export interface Announcement {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tag: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  runs: number;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Booking {
  id: string;
  runId: string;
  distance: RunDistance;
  status: "upcoming" | "completed" | "cancelled";
  amount: number;
}

export interface Runner {
  id: string;
  name: string;
  km: number;
  runs: number;
  image: string;
}

export interface Partner {
  id: string;
  name: string;
}

export type GalleryCategory = "Runs" | "Events" | "Social";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: "users" | "flame" | "heart" | "smile";
}

export interface AdminRunRow {
  id: string;
  title: string;
  date: string;
  booked: number;
  capacity: number;
  status: "Live" | "Draft" | "Sold out";
}
