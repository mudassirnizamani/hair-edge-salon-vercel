import type { HoursRange } from "@/data/salonData";

export function formatPrice(amount: number): string {
  return `Rs ${amount.toLocaleString("en-US")}`;
}

export function formatDuration(minutes: number): string {
  return `${minutes} min`;
}

/** "13:30" → "1:30 PM" */
export function formatClock(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

/** {11:00, 13:00} → "11:00 AM – 1:00 PM" */
export function formatRange(range: HoursRange): string {
  return `${formatClock(range.open)} – ${formatClock(range.close)}`;
}

export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}
