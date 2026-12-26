import { marqueeItems } from "@/data/salonData";
import { cn } from "@/lib/cn";

/** The track holds two copies so the -50% loop is seamless. */
function Copy() {
  return (
    <ul className="flex shrink-0 items-center">
      {marqueeItems.map((item, index) => (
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
}

/** Decorative scrolling ribbon of what we do. Hidden from assistive tech (it only repeats the menu). */
export function Marquee() {
  return (
    <div aria-hidden className="overflow-hidden border-y border-line py-8 sm:py-10">
      <div className="marquee-track flex w-max">
        <Copy />
        <Copy />
      </div>
    </div>
  );
}
