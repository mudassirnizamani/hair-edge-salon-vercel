import { cn } from "@/lib/cn";
import { Words } from "./Words";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Words within the title to set in bronze italics, e.g. "pricing". */
  emphasis?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  emphasis,
  description,
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  const at = emphasis ? title.lastIndexOf(emphasis) : -1;
  const plain = at >= 0 ? title.slice(0, at).trimEnd() : title;
  const rest = emphasis && at >= 0 ? title.slice(at + emphasis.length).trimStart() : "";
  const count = (text: string) => (text ? text.split(" ").length : 0);
  const plainCount = count(plain);

  return (
    <div
      data-reveal
      data-fx="words"
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent",
          align === "center" && "justify-center",
        )}
      >
        <span aria-hidden className="draw h-px w-10 bg-accent" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-5xl leading-[1] tracking-tight text-balance sm:text-6xl lg:text-7xl"
      >
        <Words text={plain} />
        {emphasis ? (
          <>
            {plain ? " " : null}
            <em className="text-bronze">
              <Words text={emphasis} start={plainCount} />
            </em>
          </>
        ) : null}
        {rest ? (
          <>
            {" "}
            <Words text={rest} start={plainCount + count(emphasis ?? "")} />
          </>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-6 text-base leading-relaxed text-muted text-pretty sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
