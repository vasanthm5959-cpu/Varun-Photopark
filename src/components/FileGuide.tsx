import { howItWorksPage } from "@/content/site";
import { Copy } from "./Copy";
import type { IconName } from "./Icon";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

/** One icon + accent colour per guide card, in the same order as `prepare.items` in site.ts. */
const cardStyle: { icon: IconName; color: string }[] = [
  { icon: "file", color: "text-cyan" },
  { icon: "resolution", color: "text-brand" },
  { icon: "palette", color: "text-yellow" },
  { icon: "crop", color: "text-paper-white" },
];

/** "Prepare your files": four spec cards plus a reassurance note. */
export function FileGuide() {
  const { prepare } = howItWorksPage;
  return (
    <Section tone="ink" className="border-y border-dark-outline">
      <SectionHeading tone="ink" title={prepare.heading} accent={prepare.accent} />

      <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
        {prepare.items.map((item, i) => {
          const style = cardStyle[i % cardStyle.length];
          return (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 2) * 0.08}
              className="flex flex-col gap-gutter-lg rounded-lg border border-dark-outline bg-dark-surface-container p-gutter-lg sm:p-gutter-xl"
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-dark-outline bg-dark-surface">
                <Icon name={style.icon} size={24} className={style.color} />
              </span>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-md">{item.title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  <Copy>{item.body}</Copy>
                </p>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <Reveal className="mt-gutter-lg rounded-lg border border-brand/40 bg-dark-surface-container p-gutter-lg sm:p-gutter-xl">
        <h3 className="font-headline text-headline-md">{prepare.note.title}</h3>
        <p className="mt-gutter-xs font-body text-body-md text-dark-on-surface-variant text-pretty">
          {prepare.note.body}
        </p>
      </Reveal>
    </Section>
  );
}
