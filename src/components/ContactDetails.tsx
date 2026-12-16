import type { ReactNode } from "react";
import { business, contactLinks, contactPage } from "@/content/site";
import { hasPlaceholder } from "@/lib/placeholder";
import { Copy } from "./Copy";
import type { IconName } from "./Icon";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

interface ContactCardProps {
  icon: IconName;
  label: string;
  /** Link target. Omit for plain info cards (address, hours). */
  href?: string;
  /** Text on the call-to-action line, shown for link cards. */
  action?: string;
  children: ReactNode;
}

const cardClasses =
  "group flex flex-col justify-between gap-gutter-lg rounded-lg border border-light-outline bg-paper-white p-gutter-lg sm:p-gutter-xl";

/** One contact method: icon, label, the value, and (for links) an arrow + action label. */
function ContactCard({ icon, label, href, action, children }: ContactCardProps) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="flex size-12 items-center justify-center rounded-full border border-light-outline bg-light-surface-container">
          <Icon name={icon} size={24} className="text-light-primary" />
        </span>
        {href && (
          <Icon
            name="arrow-outward"
            size={20}
            className="text-light-on-surface-variant transition-colors duration-state-change group-hover:text-light-primary"
          />
        )}
      </div>
      <div>
        <p className="mb-gutter-xs font-label text-label-sm tracking-wider text-light-on-surface-variant uppercase">
          {label}
        </p>
        <p className="font-headline text-title-md break-words">{children}</p>
        {action && <p className="mt-gutter-xs font-body text-body-md text-light-on-surface-variant">{action}</p>}
      </div>
    </>
  );

  if (!href) return <div className={cardClasses}>{body}</div>;
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${cardClasses} transition-colors duration-state-change hover:border-light-on-surface`}
    >
      {body}
    </a>
  );
}

/** Left column of the Contact page: four contact cards, opening hours and the map block. */
export function ContactDetails() {
  const { cards, map } = contactPage;
  return (
    <div className="flex flex-col gap-gutter-lg">
      <Reveal className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2">
        <ContactCard icon="chat" label={cards.whatsapp.label} href={contactLinks.whatsapp} action={cards.whatsapp.button}>
          <Copy>{business.whatsappDisplay}</Copy>
        </ContactCard>
        <ContactCard icon="call" label={cards.phone.label} href={contactLinks.phone} action={cards.phone.button}>
          <Copy>{business.phone}</Copy>
        </ContactCard>
        <ContactCard icon="mail" label={cards.email.label} href={contactLinks.email} action={cards.email.button}>
          <Copy>{business.email}</Copy>
        </ContactCard>
        <ContactCard icon="location" label={cards.visit.label}>
          <Copy>{business.address}</Copy>
          <br />
          <Copy>{business.city}</Copy>
        </ContactCard>
      </Reveal>

      <Reveal className="rounded-lg border border-light-outline bg-light-surface-container p-gutter-lg sm:p-gutter-xl">
        <div className="flex items-start gap-gutter-md">
          <Icon name="clock" size={24} className="mt-0.5 shrink-0 text-light-primary" />
          <div>
            <h2 className="mb-gutter-xs font-headline text-title-md">{cards.hours.label}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              <Copy>{business.hours}</Copy>
            </p>
          </div>
        </div>
      </Reveal>

      {/* Static map block: no embed (keeps the page fast and cookie-free); links out to Google Maps. */}
      <Reveal className="overflow-hidden rounded-xl border border-light-outline bg-paper-white p-gutter-sm">
        <div className="studio-grain relative flex aspect-[16/9] flex-col items-center justify-center gap-gutter-sm overflow-hidden rounded-lg bg-dark-surface p-gutter-md text-center text-dark-on-surface">
          <Icon name="location" size={40} className="text-brand" />
          <p className="font-title text-title-md">
            <Copy>{business.address}</Copy>
          </p>
        </div>
        <p className="px-gutter-xs pt-gutter-md font-label text-label-lg">
          {hasPlaceholder(business.googleMapsUrl) ? (
            <span className="text-light-on-surface-variant">
              {map.linkLabel} <Copy>{business.googleMapsUrl}</Copy>
            </span>
          ) : (
            <a
              href={business.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs text-light-primary hover:underline"
            >
              {map.linkLabel}
              <Icon name="arrow-outward" size={18} />
            </a>
          )}
        </p>
      </Reveal>
    </div>
  );
}
