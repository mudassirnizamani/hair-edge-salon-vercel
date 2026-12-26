"use client";

import type { CSSProperties } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { salon, weeklyHours } from "@/data/salonData";
import { cn } from "@/lib/cn";
import { formatRange } from "@/lib/format";
import { useSalonClock } from "@/lib/useSalonClock";
import { bookingUrl, whatsappUrl } from "@/lib/whatsapp";
import { InstagramIcon } from "./icons";
import { Words } from "./Words";

function HoursTable() {
  const clock = useSalonClock();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-3xl">Opening hours</h3>
        {clock ? (
          <span
            role="status"
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
              clock.isOpen
                ? "bg-emerald-400/15 text-emerald-300"
                : "bg-raised text-muted",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 rounded-full",
                clock.isOpen ? "bg-emerald-400" : "bg-muted/60",
              )}
            />
            {clock.isOpen ? "Open now" : "Closed now"}
          </span>
        ) : null}
      </div>

      <table className="mt-5 w-full text-sm">
        <caption className="sr-only">Weekly opening hours</caption>
        <tbody className="divide-y divide-line">
          {weeklyHours.map((day) => {
            const isToday = clock?.dayIndex === day.dayIndex;
            return (
              <tr
                key={day.dayIndex}
                aria-current={isToday ? "date" : undefined}
                className={cn(isToday ? "text-ink" : "text-muted")}
              >
                <th
                  scope="row"
                  className={cn(
                    "py-3 pr-4 text-left",
                    isToday ? "font-semibold" : "font-normal",
                  )}
                >
                  {day.label}
                  {isToday ? (
                    <span className="ml-2 text-xs font-semibold text-accent">
                      Today
                    </span>
                  ) : null}
                </th>
                <td className="py-3 text-right tabular-nums">
                  {day.ranges.map((range) => (
                    <span key={range.open} className="block whitespace-nowrap">
                      {formatRange(range)}
                    </span>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function Footer() {
  const contactLink =
    "group inline-flex items-start gap-4 transition-colors duration-300 hover:text-accent";

  return (
    <footer
      id="contact"
      aria-labelledby="footer-title"
      className="theme-night relative overflow-hidden rounded-t-[2.5rem] bg-surface sm:rounded-t-[4rem]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
        {/* Closing call to action */}
        <div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-end">
          <h2
            id="footer-title"
            data-reveal
            data-fx="words"
            className="font-display text-[4.5rem] leading-[0.92] tracking-tight sm:text-[8rem] lg:text-[9rem]"
          >
            <Words text="Your chair" />
            <br />
            <em className="text-bronze">
              <Words text="is waiting." start={2} />
            </em>
          </h2>

          <a
            href={bookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            style={{ "--i": 3 } as CSSProperties}
            className="group relative isolate flex size-36 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-canvas shadow-[inset_0_2px_0_rgb(255_255_255/0.35),inset_0_-6px_12px_rgb(90_55_20/0.45),0_24px_40px_-16px_rgb(0_0_0/0.8)] transition-[scale] duration-500 before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-ink before:transition-transform before:duration-500 hover:scale-105 hover:before:translate-y-0 active:scale-95 sm:size-44"
          >
            <span className="flex flex-col items-center gap-1.5 text-center text-sm font-semibold leading-tight">
              <MessageCircle aria-hidden className="size-7" strokeWidth={1.75} />
              Book on
              <br />
              WhatsApp
              <span className="sr-only"> (opens WhatsApp)</span>
            </span>
          </a>
        </div>

        <div className="mt-24 grid gap-16 border-t border-line pt-16 lg:grid-cols-12 lg:gap-10">
          <div
            data-reveal
            className="lg:col-span-5"
          >
            <h3 className="font-display text-3xl">Visit &amp; contact</h3>
            <ul className="mt-6 space-y-5 text-lg text-ink/90">
              <li>
                <a
                  href={salon.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLink}
                >
                  <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                  <address className="not-italic leading-relaxed">
                    {salon.address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </a>
              </li>
              <li>
                <a href={`tel:${salon.phone.tel}`} className={contactLink}>
                  <Phone aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                  {salon.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLink}
                >
                  <MessageCircle aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${salon.email}`} className={contactLink}>
                  <Mail aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                  {salon.email}
                </a>
              </li>
              <li>
                <a
                  href={salon.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLink}
                >
                  <InstagramIcon className="mt-1 size-5 shrink-0 text-accent" />
                  {salon.instagram.handle}
                </a>
              </li>
            </ul>
          </div>

          <div
            data-reveal
            style={{ "--i": 1 } as CSSProperties}
            className="lg:col-span-5 lg:col-start-8"
          >
            <HoursTable />
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>© {salon.name} Salon. All rights reserved.</p>
          <p>{salon.address.lines[0]}, Islamabad</p>
        </div>
      </div>

      {/* Giant wordmark, cropped by the bottom edge. Static: it sits too close to the page end to ever trigger a scroll reveal. */}
      <p
        aria-hidden
        className="pointer-events-none mt-6 select-none whitespace-nowrap text-center font-display text-[24vw] leading-[0.8] tracking-tight text-ink/[0.07] sm:text-[20vw]"
      >
        Hair <em>Edge</em>
      </p>
    </footer>
  );
}
