import type { CSSProperties } from "react";
import Image from "next/image";
import { lookbook, salon } from "@/data/salonData";
import { InstagramIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";

export function LookbookGallery() {
  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-title"
      className="bg-surface py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            id="lookbook-title"
            eyebrow="Lookbook"
            title="Recent work, up close"
            emphasis="up close"
          />
          <a
            href={salon.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-line px-5 py-3 text-sm font-semibold transition-colors duration-300 hover:border-accent hover:text-accent sm:self-auto"
          >
            <InstagramIcon className="size-4" />
            {salon.instagram.handle}
          </a>
        </div>

        {/* The middle column drops down on desktop for an editorial, staggered rhythm. */}
        <ul className="mt-16 grid grid-cols-2 gap-3 [perspective:1400px] sm:gap-5 lg:grid-cols-3 lg:gap-6 lg:pb-14">
          {lookbook.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-fx="clip"
              style={{ "--i": index % 3 } as CSSProperties}
              className="parallax-frame swing relative aspect-[4/5] [--curtain:var(--color-surface)] lg:[&:nth-child(3n+2)]:translate-y-14"
            >
              <figure
                data-tilt
                tabIndex={0}
                className="card-shadow group absolute inset-0 rounded-2xl shadow-lift"
              >
                <div className="absolute inset-0 overflow-hidden rounded-2xl bg-raised">
                  <div className="settle absolute inset-0">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, 48vw"
                      className="parallax object-cover transition-[scale] duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
                    />
                  </div>
                  <div
                    aria-hidden
                    className="theme-night absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-canvas/95 via-canvas/55 to-transparent transition-opacity duration-500 can-hover:opacity-0 can-hover:group-hover:opacity-100 can-hover:group-focus-visible:opacity-100"
                  />
                  <span aria-hidden className="glare" />
                </div>
                <figcaption className="theme-night lift absolute inset-x-0 bottom-0 p-4 transition-[opacity,translate] duration-500 sm:p-6 can-hover:translate-y-3 can-hover:opacity-0 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100 can-hover:group-focus-visible:translate-y-0 can-hover:group-focus-visible:opacity-100">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-display text-2xl leading-tight sm:text-3xl">
                    {item.title}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
