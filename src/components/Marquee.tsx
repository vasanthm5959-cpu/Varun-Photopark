import { home } from "@/content/site";

const dots = ["bg-cyan", "bg-brand", "bg-yellow"];

/** One loop of the marquee: services alternating grotesk / italic serif, separated by CMYK dots. */
function Loop({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex items-center gap-gutter-xl pr-gutter-xl"
      {...(hidden ? { "aria-hidden": true } : {})}
    >
      {home.marquee.map((item, i) => (
        <li key={item} className="flex items-center gap-gutter-xl">
          <span
            className={
              i % 2 === 0
                ? "font-display text-headline-md whitespace-nowrap text-paper-white"
                : "font-serif text-headline-lg whitespace-nowrap text-paper-white italic"
            }
          >
            {item}
          </span>
          <span className={`size-2 rounded-full ${dots[i % dots.length]}`} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Infinite services strip. Six identical loops, the animation shifts by exactly half
 * (three loops), so the strip never runs out even on very wide screens. Only the first
 * loop is exposed to assistive tech.
 */
export function Marquee() {
  return (
    <section
      aria-label="What we print"
      className="overflow-hidden border-y border-dark-outline bg-ink-black py-gutter-md"
    >
      <div className="marquee-track items-center">
        <Loop />
        {Array.from({ length: 5 }, (_, i) => (
          <Loop key={i} hidden />
        ))}
      </div>
    </section>
  );
}
