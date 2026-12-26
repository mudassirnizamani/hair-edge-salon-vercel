import { Fragment, type CSSProperties } from "react";

interface WordsProps {
  text: string;
  /** Index of the first word, so a headline split across elements keeps one continuous stagger. */
  start?: number;
}

/**
 * Splits text into words that rise out of a mask (see `.word` in globals.css).
 * Real spaces are kept between the words, so copy-paste and screen readers see normal text.
 */
export function Words({ text, start = 0 }: WordsProps) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      <span className="word">
        <span style={{ "--w": start + index } as CSSProperties}>{word}</span>
      </span>
    </Fragment>
  ));
}
