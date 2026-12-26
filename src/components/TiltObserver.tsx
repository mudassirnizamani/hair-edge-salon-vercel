"use client";

import { useEffect } from "react";

const MAX_DEG = 7;

/**
 * Cursor-driven 3D tilt. Mount once; mark any element with `data-tilt` (see globals.css).
 * Mouse and trackpad only, and never with reduced motion.
 */
export function TiltObserver() {
  useEffect(() => {
    const enabled = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let current: HTMLElement | null = null;

    const reset = () => {
      current?.style.removeProperty("--rx");
      current?.style.removeProperty("--ry");
      current = null;
    };

    // Delegated, so content rendered later is covered without re-subscribing.
    const onMove = (event: PointerEvent) => {
      if (!enabled.matches) return;
      const card = (event.target as Element).closest<HTMLElement>("[data-tilt]");
      if (card !== current) reset();
      if (!card?.parentElement) return;
      current = card;

      // Measure the parent: the card's own box shifts as it tilts.
      const box = card.parentElement.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
      const y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
      card.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_DEG}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_DEG}deg`);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);

  return null;
}
