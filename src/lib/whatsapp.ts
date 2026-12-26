import { salon, services, stylists } from "@/data/salonData";

interface BookingRequest {
  serviceId?: string;
  stylistId?: string;
}

/** A wa.me link to the salon's WhatsApp, optionally with a pre-filled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${salon.phone.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Every "Book" button on the site opens WhatsApp with this message, so the
 * front desk knows what's wanted before the customer has typed anything.
 */
export function bookingUrl({ serviceId, stylistId }: BookingRequest = {}): string {
  const service = services.find((s) => s.id === serviceId);
  const stylist = stylists.find((s) => s.id === stylistId);

  const lines = [`Hi ${salon.name}! I’d like to book an appointment.`, ""];
  if (service) lines.push(`Service: ${service.name}`);
  if (stylist) lines.push(`Stylist: ${stylist.name}`);
  lines.push("Preferred day & time: ");

  return whatsappUrl(lines.join("\n"));
}
