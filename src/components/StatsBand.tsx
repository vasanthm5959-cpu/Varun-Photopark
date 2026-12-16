import { stats } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/** Big-number band. Renders nothing until real figures are added to `stats` in site.ts. */
export function StatsBand() {
  const visible = stats.filter((stat) => stat.value.trim() !== "");
  if (visible.length === 0) return null;

  return (
    <Section tone="ink" className="border-y border-dark-outline">
      <dl className="grid grid-cols-2 gap-gutter-xl lg:grid-cols-4">
        {visible.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 0.08}
            className="flex flex-col-reverse gap-gutter-xs border-t border-dark-outline pt-gutter-lg"
          >
            <dt className="font-body text-body-md text-dark-on-surface-variant">{stat.label}</dt>
            <dd className="font-display text-display-xl-mobile tabular-nums lg:text-display-xl">
              {stat.value}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
