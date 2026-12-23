import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TZ = "Asia/Kolkata";

/** "Sat, 10 Jan" — fixed timezone so server and client always render the same text. */
export function formatRunDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: TZ,
  }).format(new Date(`${isoDate}T00:00:00+05:30`));
}

export function formatPrice(amount: number): string {
  return amount === 0 ? "Free" : `₹${amount}`;
}

export function spotsLeft(capacity: number, booked: number): number {
  return Math.max(capacity - booked, 0);
}
