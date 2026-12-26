"use client";

import { useMemo, useSyncExternalStore } from "react";
import { salon, weeklyHours } from "@/data/salonData";
import { toMinutes } from "./format";

export interface SalonClock {
  /** 0 = Sunday … 6 = Saturday, in the salon's time zone. */
  dayIndex: number;
  /** Minutes since midnight in the salon's time zone. */
  minutes: number;
  isOpen: boolean;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: salon.timeZone,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function readClock(timestamp: number): SalonClock {
  const parts = formatter.formatToParts(new Date(timestamp));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";

  const dayIndex = Math.max(0, WEEKDAYS.indexOf(get("weekday")));
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));

  const today = weeklyHours.find((d) => d.dayIndex === dayIndex);
  const isOpen = Boolean(
    today?.ranges.some(
      (r) => minutes >= toMinutes(r.open) && minutes < toMinutes(r.close),
    ),
  );

  return { dayIndex, minutes, isOpen };
}

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

/** Whole minutes since epoch: stable between ticks so React doesn't re-render needlessly. */
const getSnapshot = () => Math.floor(Date.now() / 60_000);
const getServerSnapshot = () => null;

/**
 * Live "what time is it at the salon" value.
 * Returns null on the server and during hydration, so server HTML never contains
 * a time-dependent value (and nothing can mismatch).
 */
export function useSalonClock(): SalonClock | null {
  const minuteStamp = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  return useMemo(
    () => (minuteStamp === null ? null : readClock(minuteStamp * 60_000)),
    [minuteStamp],
  );
}
