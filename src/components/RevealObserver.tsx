"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal. Mount once; mark any element with `data-reveal`.
 * Elements already on screen are left alone, so there's no flash on load.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-reveal", "in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.setAttribute("data-reveal", "out");
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
