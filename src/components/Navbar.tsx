"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MessageCircle, Menu, Phone, X } from "lucide-react";
import { navLinks, salon } from "@/data/salonData";
import { cn } from "@/lib/cn";
import { BookButton } from "./BookButton";

function Wordmark() {
  const [first, ...rest] = salon.name.split(" ");
  return (
    <a
      href="#top"
      aria-label={`${salon.name} Salon, back to top`}
      className="flex items-baseline gap-3 rounded-md"
    >
      <span className="font-display text-3xl tracking-tight">
        {first} <em className="text-accent">{rest.join(" ")}</em>
      </span>
      <span
        aria-hidden
        className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted sm:inline"
      >
        Salon
      </span>
    </a>
  );
}

export function Navbar() {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [activeId, setActiveId] = useState("");

  // Highlight the nav link for whichever section is in the middle of the viewport.
  useEffect(() => {
    const ids = ["top", ...navLinks.map((link) => link.href.slice(1))];
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === "top" ? "" : entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => drawerRef.current?.showModal();
  const closeDrawer = () => drawerRef.current?.close();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-full border border-raised/80 bg-raised/85 shadow-soft backdrop-blur-xl backdrop-saturate-150">
      <nav
        aria-label="Primary"
        className="flex h-14 items-center justify-between gap-4 pl-5 pr-2 sm:h-16 sm:pl-7 sm:pr-3"
      >
        <Wordmark />

        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative py-2 text-sm font-medium transition-colors hover:text-ink",
                    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-500",
                    isActive
                      ? "text-ink after:scale-x-100"
                      : "text-muted after:scale-x-0 hover:after:scale-x-100",
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <BookButton size="md">
            <MessageCircle aria-hidden className="size-4" />
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Appointment</span>
          </BookButton>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
          >
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </nav>

      {/* Reading progress: fills as you scroll (CSS scroll-driven; stays empty where unsupported). */}
      <span
        aria-hidden
        className="scroll-progress absolute inset-x-8 bottom-0 h-0.5 bg-accent"
      />
      </div>

      {/* Mobile drawer: a modal <dialog> gives focus trapping, Esc-to-close and an inert page for free. */}
      <dialog
        ref={drawerRef}
        aria-label="Menu"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(24rem,92vw)] max-w-none border-l border-line bg-canvas p-0 text-ink backdrop:bg-ink/40 backdrop:backdrop-blur-sm open:flex open:animate-drawer open:flex-col"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <span className="font-display text-3xl">Menu</span>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close menu"
            className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-surface"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-5 py-4">
          {navLinks.map((link, index) => (
            <li
              key={link.href}
              style={{ "--i": index } as CSSProperties}
              className="drawer-link border-b border-line/70"
            >
              <a
                href={link.href}
                onClick={closeDrawer}
                className="flex items-baseline gap-4 py-5 font-display text-5xl"
              >
                <span className="font-sans text-xs font-semibold tabular-nums text-accent">
                  0{index + 1}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="shrink-0 space-y-3 border-t border-line p-5">
          <BookButton size="lg" className="w-full" onClick={closeDrawer}>
            <MessageCircle aria-hidden className="size-5" />
            Book on WhatsApp
          </BookButton>
          <a
            href={`tel:${salon.phone.tel}`}
            className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-muted hover:text-ink"
          >
            <Phone aria-hidden className="size-4" />
            {salon.phone.display}
          </a>
        </div>
      </dialog>
    </header>
  );
}
