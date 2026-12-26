import type { CSSProperties } from "react";
import Image from "next/image";
import { MessageCircle, Scissors } from "lucide-react";
import { heroHighlights, heroImages, salon } from "@/data/salonData";
import { buttonClasses } from "@/lib/buttons";
import { BookButton } from "./BookButton";
import { OpenNow } from "./OpenNow";
import { Words } from "./Words";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      aria-labelledby="hero-title"
    >
      {/* slow-drifting gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/3 -top-1/3 -z-10 size-[56rem] max-w-none"
      >
        <div className="drift size-full rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 pb-24 pt-10 sm:px-8 sm:pt-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-10">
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
            <em className="text-accent">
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

          {/* rotating badge */}
          <div className="animate-fade-in absolute -left-3 top-[12%] size-28 rounded-full bg-accent text-canvas shadow-2xl [animation-delay:1000ms] sm:-left-8 sm:size-32">
            <svg
              viewBox="0 0 100 100"
              aria-hidden
              className="spin-slow size-full"
            >
              <defs>
                <path
                  id="hero-badge-ring"
                  d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.6"
                fontWeight="600"
                className="uppercase"
              >
                <textPath
                  href="#hero-badge-ring"
                  textLength="236"
                  lengthAdjust="spacing"
                >
                  Hair Edge · I-10 Markaz · Islamabad ·
                </textPath>
              </text>
            </svg>
            <Scissors
              aria-hidden
              className="absolute inset-0 m-auto size-7"
              strokeWidth={1.75}
            />
          </div>

          <div className="animate-fade-in absolute -bottom-10 -right-2 w-36 [animation-delay:1200ms] sm:-right-8 sm:w-44">
            <div className="float-slow overflow-hidden rounded-2xl border-4 border-canvas shadow-2xl">
              <div className="relative aspect-square">
                <Image
                  src={heroImages.inset.src}
                  alt={heroImages.inset.alt}
                  fill
                  sizes="12rem"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
