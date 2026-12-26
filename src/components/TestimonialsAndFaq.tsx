import type { CSSProperties } from "react";
import { Quote, Star } from "lucide-react";
import { reviews } from "@/data/salonData";
import { whatsappUrl } from "@/lib/whatsapp";
import { FaqAccordion } from "./FaqAccordion";
import { SectionHeading } from "./SectionHeading";

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          style={{ "--s": i } as CSSProperties}
          className={
            i < rating
              ? "pop size-4 fill-accent text-accent"
              : "size-4 text-line"
          }
        />
      ))}
    </div>
  );
}

export function TestimonialsAndFaq() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="reviews-title"
          eyebrow="Kind Words"
          title="What our clients say"
          emphasis="clients"
          align="center"
        />

        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <li
              key={review.id}
              data-reveal
              style={{ "--i": index } as CSSProperties}
            >
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-[translate,border-color] duration-500 hover:-translate-y-1.5 hover:border-accent/40">
                <Quote
                  aria-hidden
                  className="absolute -right-3 -top-3 size-28 rotate-6 fill-accent/10 text-transparent transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110"
                />
                <Stars rating={review.rating} />
                <blockquote className="relative mt-6 flex-1 font-display text-2xl leading-snug text-pretty">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-5">
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/15 font-display text-xl text-accent"
                  >
                    {review.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold">{review.name}</span>
                    <span className="text-sm text-muted">{review.service}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-32 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Good to Know"
              title="Before you visit"
              emphasis="visit"
            />
            <p className="mt-8 text-sm text-muted">
              Still wondering about something?{" "}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
              >
                Message us on WhatsApp
              </a>
              .
            </p>
          </div>
          <div
            data-reveal
            style={{ "--i": 1 } as CSSProperties}
            className="lg:col-span-8"
          >
            <FaqAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
