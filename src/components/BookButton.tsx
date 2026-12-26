import type { ReactNode } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/lib/buttons";
import { bookingUrl } from "@/lib/whatsapp";

interface BookButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Pre-fills the WhatsApp message with this service. */
  serviceId?: string;
  /** Pre-fills the WhatsApp message with this stylist. */
  stylistId?: string;
  /** e.g. to close the mobile menu as the link opens. */
  onClick?: () => void;
}

/** Opens WhatsApp with a ready-to-send booking message, optionally naming a service or stylist. */
export function BookButton({
  children,
  variant = "primary",
  size = "md",
  className,
  serviceId,
  stylistId,
  onClick,
}: BookButtonProps) {
  return (
    <a
      href={bookingUrl({ serviceId, stylistId })}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={buttonClasses(variant, size, className)}
    >
      {children}
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}
