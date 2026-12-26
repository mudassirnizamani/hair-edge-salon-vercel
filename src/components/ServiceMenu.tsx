"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  serviceCategories,
  services,
  type ServiceCategoryId,
} from "@/data/salonData";
import { cn } from "@/lib/cn";
import { formatDuration, formatPrice } from "@/lib/format";
import { bookingUrl } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

export function ServiceMenu() {
  const [activeId, setActiveId] = useState<ServiceCategoryId>(
    serviceCategories[0].id,
  );
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeCategory =
    serviceCategories.find((category) => category.id === activeId) ??
    serviceCategories[0];
  const items = services.filter((service) => service.category === activeId);

  // WAI-ARIA tabs: arrow keys move between tabs, Home/End jump to the ends.
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = serviceCategories.length - 1;
    let next = index;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    const target = serviceCategories[next];
    setActiveId(target.id);
    tabRefs.current[target.id]?.focus();
  };

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-surface py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="services-title"
          eyebrow="The Menu"
          title="Services & pricing"
          emphasis="pricing"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo: every category is stacked and the active one fades in. */}
          <div className="min-w-0 lg:col-span-5">
            <div
              data-reveal
              data-fx="clip"
              className="parallax-frame relative aspect-[4/5] [--curtain:var(--color-surface)] lg:sticky lg:top-28"
            >
              <div
                data-tilt
                className="card-shadow group absolute inset-0 rounded-[2rem] shadow-lift"
              >
              <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-raised">
              <div className="settle absolute inset-0 [perspective:1200px]">
                {serviceCategories.map((category) => (
                  <Image
                    key={category.id}
                    src={category.image}
                    alt={category.id === activeId ? category.imageAlt : ""}
                    fill
                    sizes="(min-width: 1024px) 40vw, 92vw"
                    className={cn(
                      "parallax object-cover transition-[opacity,scale,rotate] duration-700 ease-out",
                      category.id === activeId
                        ? "scale-100 opacity-100 [rotate:y_0deg]"
                        : "scale-125 opacity-0 [rotate:y_40deg]",
                    )}
                  />
                ))}
              </div>
              <div
                aria-hidden
                className="theme-night absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-transparent"
              />
              <span aria-hidden className="glare" />
              </div>
              <div className="theme-night lift absolute inset-x-6 bottom-6">
                <p
                  key={activeId}
                  aria-hidden
                  className="animate-fade-up font-display text-4xl leading-none sm:text-5xl"
                >
                  {activeCategory.label}
                </p>
              </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Service categories"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {serviceCategories.map((category, index) => {
                const selected = category.id === activeId;
                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      tabRefs.current[category.id] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`tab-${category.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${category.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(category.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      "h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-[color,background-color,border-color] duration-300",
                      selected
                        ? "border-ink bg-ink text-canvas"
                        : "border-line text-muted hover:border-ink/60 hover:text-ink",
                    )}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div
              key={activeId}
              role="tabpanel"
              id={`panel-${activeId}`}
              aria-labelledby={`tab-${activeId}`}
              tabIndex={0}
              className="mt-8 rounded-3xl"
            >
              <p className="animate-fade-in max-w-md text-muted">
                {activeCategory.blurb}
              </p>

              <ul className="mt-6 border-t border-line">
                {items.map((service, index) => (
                  <li
                    key={service.id}
                    style={{ animationDelay: `${index * 80}ms` }}
                    className="animate-fade-up border-b border-line"
                  >
                    <a
                      href={bookingUrl({ serviceId: service.id })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative -mx-4 flex items-center gap-5 rounded-2xl px-4 py-6 transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:bg-raised hover:shadow-soft focus-visible:bg-raised"
                    >
                      <span
                        aria-hidden
                        className="w-7 shrink-0 text-xs font-semibold tabular-nums text-accent"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2">
                        <span className="block font-display text-3xl leading-tight sm:text-4xl">
                          {service.name}
                        </span>
                        <span className="mt-1 block max-w-md text-sm text-muted text-pretty">
                          {service.description}
                        </span>
                      </span>

                      <span className="flex shrink-0 flex-col items-end gap-1 text-right">
                        <span className="font-semibold text-accent">
                          {formatPrice(service.priceFrom)}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-muted">
                          <Clock aria-hidden className="size-3" />
                          {formatDuration(service.durationMin)}
                        </span>
                      </span>
                      <span className="sr-only">Book on WhatsApp</span>

                      <span
                        aria-hidden
                        className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-line transition-[background-color,border-color,color,rotate] duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-canvas group-focus-visible:rotate-45 group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-canvas sm:flex"
                      >
                        <ArrowUpRight className="size-5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-muted">
                Starting prices in PKR. Tap any line to book on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
