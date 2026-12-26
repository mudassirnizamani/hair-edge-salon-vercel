import type { CSSProperties } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { stylists } from "@/data/salonData";
import { bookingUrl } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

export function StylistGrid() {
  return (
    <section
      id="stylists"
      aria-labelledby="stylists-title"
      className="py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="stylists-title"
          eyebrow="The Team"
          title="Meet your stylists"
          emphasis="stylists"
        />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stylists.map((stylist, index) => (
            <li
              key={stylist.id}
              data-reveal
              data-fx="clip"
              style={{ "--i": index } as CSSProperties}
              className="parallax-frame relative aspect-[3/4]"
            >
              <div
                data-tilt
                className="card-shadow group absolute inset-0 rounded-3xl shadow-lift"
              >
              <div className="absolute inset-0 overflow-hidden rounded-3xl bg-surface">
              <div className="settle absolute inset-0">
                <Image
                  src={stylist.image}
                  alt={stylist.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 92vw"
                  className="parallax object-cover transition-[filter,scale] duration-700 ease-out group-hover:scale-105 can-hover:grayscale can-hover:group-hover:grayscale-0 can-hover:group-focus-within:grayscale-0"
                />
              </div>

              <div
                aria-hidden
                className="theme-night absolute inset-0 bg-gradient-to-t from-canvas via-canvas/30 to-transparent"
              />
              <span aria-hidden className="glare" />
              </div>

              <div className="theme-night lift absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div className="min-w-0">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">
                    {stylist.role}
                  </p>
                  <h3 className="mt-2 font-display text-4xl leading-none">
                    {stylist.name}
                  </h3>

                  {/* Bio and specialties slide open on hover; they stay in the DOM for screen readers. */}
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out can-hover:group-hover:grid-rows-[1fr] can-hover:group-focus-within:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="pt-3 text-sm leading-relaxed text-ink/80 text-pretty">
                        {stylist.bio}
                      </p>
                      <ul
                        aria-label={`${stylist.firstName}’s specialties`}
                        className="flex flex-wrap gap-1.5 pt-3"
                      >
                        {stylist.specialties.map((specialty) => (
                          <li
                            key={specialty}
                            className="rounded-full border border-ink/20 px-2.5 py-1 text-xs text-ink"
                          >
                            {specialty}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <a
                  href={bookingUrl({ stylistId: stylist.id })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book with ${stylist.firstName} on WhatsApp`}
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-canvas transition-[background-color,rotate] duration-500 hover:rotate-12 hover:bg-accent"
                >
                  <MessageCircle aria-hidden className="size-5" />
                </a>
              </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
