import type { CSSProperties } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { heroHighlights, heroImages, salon } from "@/data/salonData";
import { buttonClasses } from "@/lib/buttons";
import { BookButton } from "./BookButton";
import { HeroRazor } from "./HeroRazor";
import { OpenNow } from "./OpenNow";
import { Words } from "./Words";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate -mt-[4.25rem] overflow-hidden pt-[4.25rem] sm:-mt-[4.75rem] sm:pt-[4.75rem]"
      aria-labelledby="hero-title"
    >
      {/* slow-drifting gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/3 -top-1/3 -z-10 size-[56rem] max-w-none"
      >
        <div className="drift size-full rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 pb-24 pt-10 sm:px-8 sm:pt-14 lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-10">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="animate-fade-up">
            <OpenNow />
          </div>

          <h1
            id="hero-title"
            className="mt-9 font-display text-[4.5rem] leading-[0.9] tracking-tight sm:text-[8rem] lg:text-[9rem]"
          >
            <Words text="Cut with" />
            <br />
            <em className="text-bronze">
              <Words text="intention." start={2} />
            </em>
          </h1>

          <p className="animate-fade-up mt-9 max-w-md text-lg leading-relaxed text-muted text-pretty [animation-delay:700ms]">
            {salon.tagline}
          </p>

          <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:850ms] sm:flex-row">
            <BookButton size="lg">
              <MessageCircle aria-hidden className="size-5" />
              Book on WhatsApp
            </BookButton>
            <a href="#services" className={buttonClasses("secondary", "lg")}>
              Explore Menu
            </a>
          </div>

          <ul className="animate-fade-up mt-12 flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted [animation-delay:1000ms]">
            {heroHighlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span aria-hidden className="size-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Imagery */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div
            aria-hidden
            className="animate-fade-in absolute -right-4 top-6 h-full w-full rounded-t-[12rem] rounded-b-[2rem] border border-accent/50 [animation-delay:1100ms]"
          />

          <div
            aria-hidden
            className="animate-fade-in absolute inset-0 rounded-t-[12rem] rounded-b-[2rem] shadow-lift [animation-delay:1100ms]"
          />

          <div
            style={{ "--delay": "0.25s" } as CSSProperties}
            className="unroll relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] bg-surface"
          >
            <div
              style={{ "--delay": "0.25s" } as CSSProperties}
              className="settle-load absolute inset-0"
            >
              <Image
                src={heroImages.main.src}
                alt={heroImages.main.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
                className="parallax-hero object-cover"
              />
            </div>
          </div>

          {/* 3D razor, breaking out of the frame */}
          <HeroRazor className="absolute -bottom-[14%] -left-[19%] aspect-square w-[115%] sm:-left-[30%] drop-shadow-[0_24px_22px_rgb(40_22_8/0.45)]" />
        </div>
      </div>
    </section>
  );
}
