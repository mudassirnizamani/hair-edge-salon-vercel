import { cn } from "@/lib/cn";
import { Words } from "./Words";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Trailing words of the title to set in gold italics, e.g. "pricing". */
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
  const plain = emphasis ? title.slice(0, title.lastIndexOf(emphasis)).trimEnd() : title;
  const plainCount = plain ? plain.split(" ").length : 0;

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
            <em className="text-accent">
              <Words text={emphasis} start={plainCount} />
            </em>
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
