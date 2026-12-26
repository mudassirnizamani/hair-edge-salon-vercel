import { marqueeItems } from "@/data/salonData";
import { cn } from "@/lib/cn";

/** One endless row; the track holds two copies so the -50% loop is seamless. */
function Row({ reverse = false, offset = 0 }: { reverse?: boolean; offset?: number }) {
  const items = [...marqueeItems.slice(offset), ...marqueeItems.slice(0, offset)];
  const copy = (
    <ul className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <li
          key={item}
          className={cn(
            "flex items-center gap-8 pr-8 font-display text-6xl italic sm:text-8xl",
            index % 2 === 0 ? "text-ink" : "text-outline",
          )}
        >
          {item}
          <span aria-hidden className="text-3xl not-italic text-accent">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden">
      <div
        data-reverse={reverse || undefined}
        className="marquee-track flex w-max"
      >
        {copy}
        {copy}
      </div>
    </div>
  );
}

/** Decorative scrolling ribbon of what we do. Hidden from assistive tech (it only repeats the menu). */
export function Marquee() {
  return (
    <div
      aria-hidden
      className="space-y-2 border-y border-line py-8 sm:space-y-4 sm:py-12"
    >
      <Row />
      <Row reverse offset={3} />
    </div>
  );
}
