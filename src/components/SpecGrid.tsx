import { studioPage } from "@/content/site";
import { Copy } from "./Copy";

const specDots = ["bg-cyan", "bg-brand", "bg-yellow", "bg-paper-white"];

/** Press specs as dark cards. Simple specs show one big value; list specs (ink, media) span wider. */
export function SpecGrid({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid grid-cols-1 gap-gutter-md md:grid-cols-2 ${className}`}>
      {studioPage.press.specs.map((spec, i) => (
        <div
          key={spec.label}
          className="flex flex-col gap-gutter-md rounded-md border border-dark-outline bg-dark-surface p-gutter-lg"
        >
          <div className="flex items-center justify-between">
            <dt className="font-label text-label-sm tracking-wider text-dark-on-surface-variant uppercase">
              {spec.label}
            </dt>
            <span className={`size-2 rounded-full ${specDots[i % specDots.length]}`} aria-hidden="true" />
          </div>
          <dd>
            {spec.items ? (
              <ul className="flex flex-wrap gap-gutter-xs">
                {spec.items.map((item) => (
                  <li
                    key={item.text}
                    className="inline-flex items-center gap-gutter-xs rounded-full border border-dark-outline bg-dark-surface-container px-gutter-md py-gutter-xs font-label text-label-lg text-dark-on-surface"
                  >
                    {item.swatch && (
                      <span className="flex -space-x-1" aria-hidden="true">
                        {item.swatch.map((colour) => (
                          <span
                            key={colour}
                            className="size-3 rounded-full ring-1 ring-dark-surface"
                            style={{ backgroundColor: colour }}
                          />
                        ))}
                      </span>
                    )}
                    {item.text}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="font-display text-headline-md tabular-nums">
                <Copy>{spec.value}</Copy>
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
