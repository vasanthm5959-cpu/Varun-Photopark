import { splitPlaceholders } from "@/lib/placeholder";

/**
 * Renders a copy string from `site.ts`. Any `{{TOKEN}}` still in the text is shown
 * as a clearly visible dashed placeholder so nothing unfinished ships unnoticed.
 */
export function Copy({ children }: { children: string }) {
  return (
    <>
      {splitPlaceholders(children).map((part, i) =>
        part.placeholder ? (
          <span key={i} className="placeholder-chip" title="Placeholder: supply the real value in src/content/site.ts">
            {part.text}
          </span>
        ) : (
          part.text
        ),
      )}
    </>
  );
}
