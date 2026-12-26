"use client";

import { cn } from "@/lib/cn";
import { useSalonClock } from "@/lib/useSalonClock";

/** Live open/closed pill. Neutral on the server and during hydration, then switches to the real state. */
export function OpenNow() {
  const clock = useSalonClock();
  const open = clock?.isOpen ?? false;

  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-500",
        open
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
          : "border-line text-muted",
      )}
    >
      <span aria-hidden className="relative flex size-2">
        {open ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            open ? "bg-emerald-400" : "bg-muted/60",
          )}
        />
      </span>
      {clock ? (open ? "Open now" : "Closed now") : "Open daily"}
      <span aria-hidden className="opacity-40">
        ·
      </span>
      <span className="font-medium text-muted">11 AM – 11 PM</span>
    </p>
  );
}
