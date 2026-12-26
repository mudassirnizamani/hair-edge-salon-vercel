"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Decorative 3D razor. three.js is fetched only once the browser is idle; if that or WebGL
 * fails, the hero photo simply stands on its own.
 */
export function HeroRazor({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;

    const load = () => {
      import("@/lib/razorScene")
        .then(({ createRazorScene }) => {
          if (cancelled) return;
          dispose = createRazorScene(host);
          host.dataset.ready = "";
        })
        .catch((error) => console.warn("3D razor unavailable:", error));
    };
    // Safari has no requestIdleCallback.
    const idle = typeof window.requestIdleCallback === "function";
    const handle = idle
      ? window.requestIdleCallback(load, { timeout: 1500 })
      : window.setTimeout(load, 300);

    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      dispose?.();
      delete host.dataset.ready;
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={cn(
        "pointer-events-none opacity-0 transition-opacity duration-700 data-[ready]:opacity-100",
        className,
      )}
    />
  );
}
