interface AccentTextProps {
  /** Full text, e.g. "From pixels to print". */
  text: string;
  /** The part of `text` to set in the italic serif accent, e.g. "print". */
  accent: string;
  /** Colour (and optionally size) classes for the accent, e.g. "text-light-primary". */
  accentClassName: string;
}

/** Headline helper: sets one phrase of a heading in the editorial italic serif accent. */
export function AccentText({ text, accent, accentClassName }: AccentTextProps) {
  const index = text.lastIndexOf(accent);
  if (index < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <span className={`font-serif font-normal italic ${accentClassName}`}>{accent}</span>
      {text.slice(index + accent.length)}
    </>
  );
}
