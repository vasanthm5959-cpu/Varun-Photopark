import { contactLinks, contactPage, cta } from "@/content/site";
import { ButtonAnchor } from "./Button";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

const numberColors = ["text-cyan", "text-dark-primary", "text-yellow", "text-paper-white", "text-cyan"];

/** Right column of the Contact page: what to put in a quote message, with direct action buttons. */
export function QuoteChecklist() {
  const { checklist } = contactPage;
  return (
    <Reveal delay={0.1}>
      <aside
        aria-labelledby="checklist-title"
        className="flex flex-col gap-gutter-lg rounded-xl border border-dark-outline bg-ink-black p-gutter-lg text-paper-white shadow-2xl sm:p-gutter-xl lg:sticky lg:top-28"
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-dark-outline pb-gutter-lg">
          <h2 id="checklist-title" className="font-display text-headline-lg">
            {checklist.heading}
          </h2>
          <div className="flex items-center gap-1 pt-2" aria-hidden="true">
            <span className="size-2 rounded-full bg-cyan" />
            <span className="size-2 rounded-full bg-brand" />
            <span className="size-2 rounded-full bg-yellow" />
          </div>
        </div>

        <ol className="flex flex-col gap-gutter-sm">
          {checklist.items.map((item, i) => (
            <li
              key={item}
              className="flex items-start gap-gutter-md rounded-lg border border-dark-outline bg-dark-surface-container p-gutter-md"
            >
              <span className={`pt-0.5 font-label text-label-sm tabular-nums ${numberColors[i % numberColors.length]}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-body text-body-md text-pretty">{item}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-gutter-sm border-t border-dark-outline pt-gutter-lg">
          <ButtonAnchor href={contactLinks.whatsapp} variant="primary">
            <Icon name="chat" size={20} />
            {cta.whatsapp}
          </ButtonAnchor>
          <ButtonAnchor href={contactLinks.email} variant="secondary">
            <Icon name="mail" size={20} />
            {cta.email}
          </ButtonAnchor>
        </div>
      </aside>
    </Reveal>
  );
}
