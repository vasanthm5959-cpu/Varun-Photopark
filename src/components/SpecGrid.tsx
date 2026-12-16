import { studioPage } from "@/content/site";
import { Copy } from "./Copy";

const specDots = ["bg-cyan", "bg-brand", "bg-yellow", "bg-paper-white"];

/** The four press specs (label + value) as dark cards. Values stay placeholders until confirmed. */
export function SpecGrid({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {studioPage.press.specs.map((spec, i) => (
        <div
          key={spec.label}
          className="flex flex-col gap-gutter-xs rounded-md border border-dark-outline bg-dark-surface p-gutter-lg"
        >
          <div className="flex items-center justify-between">
            <dt className="font-label text-label-sm tracking-wider text-dark-on-surface-variant uppercase">
              {spec.label}
            </dt>
            <span className={`size-2 rounded-full ${specDots[i % specDots.length]}`} aria-hidden="true" />
          </div>
          <dd className="font-display text-title-md tabular-nums sm:text-headline-md">
            <Copy>{spec.value}</Copy>
          </dd>
        </div>
      ))}
    </dl>
  );
}
