"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/salonData";
import { cn } from "@/lib/cn";

export function FaqAccordion() {
  // One item open at a time; the first starts open so the pattern is obvious.
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <h4>
              <button
                type="button"
                id={`faq-button-${faq.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-accent",
                  isOpen && "text-accent",
                )}
              >
                <span className="font-display text-3xl leading-snug">
                  {faq.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-[rotate,background-color,border-color,color] duration-500",
                    isOpen
                      ? "rotate-[135deg] border-accent bg-accent text-canvas"
                      : "group-hover:border-accent",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h4>

            {/* grid-rows 0fr → 1fr animates height without measuring it */}
            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-button-${faq.id}`}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    "max-w-2xl pb-7 leading-relaxed text-muted text-pretty transition-[opacity,translate] duration-500",
                    isOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  )}
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
