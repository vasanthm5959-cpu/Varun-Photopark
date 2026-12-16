import Link from "next/link";
import { business, contactLinks, footer, nav } from "@/content/site";
import { Copy } from "./Copy";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";

const headingClass =
  "mb-gutter-xs font-label text-label-sm uppercase tracking-wider text-dark-on-surface-variant";
const linkClass =
  "font-body text-body-md text-dark-on-surface transition-colors duration-state-change hover:text-brand";

interface IconLink {
  label: string;
  href: string;
  icon: IconName;
}

/** Round icon buttons: contact channels always, social icons only when a URL is set. */
function iconLinks(): IconLink[] {
  const links: IconLink[] = [
    { label: "WhatsApp", href: contactLinks.whatsapp, icon: "chat" },
    { label: "Email", href: contactLinks.email, icon: "mail" },
    { label: "Call", href: contactLinks.phone, icon: "call" },
  ];
  if (business.instagramUrl) links.push({ label: "Instagram", href: business.instagramUrl, icon: "instagram" });
  if (business.facebookUrl) links.push({ label: "Facebook", href: business.facebookUrl, icon: "facebook" });
  return links;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-dark-outline bg-dark-surface pb-gutter-xl pt-section text-dark-on-surface">
      <div className="mx-auto max-w-7xl px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 gap-gutter-xl border-b border-dark-outline pb-12 md:grid-cols-12">
          {/* Brand + blurb */}
          <div className="flex flex-col items-start gap-gutter-md md:col-span-4">
            <Logo height={72} className="rounded-base" />
            <p className="max-w-xs font-body text-body-md text-dark-on-surface-variant text-pretty">
              {footer.blurb}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="flex flex-col gap-gutter-sm md:col-span-3">
            <h2 className={headingClass}>{footer.linksHeading}</h2>
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-gutter-sm md:col-span-3">
            <h2 className={headingClass}>{footer.contactHeading}</h2>
            <p className="font-body text-body-md text-dark-on-surface">
              <Copy>{business.address}</Copy>
              <br />
              <Copy>{business.city}</Copy>
            </p>
            <a href={contactLinks.phone} className={`${linkClass} tabular-nums`}>
              <Copy>{business.phone}</Copy>
            </a>
            <a href={contactLinks.email} className={linkClass}>
              <Copy>{business.email}</Copy>
            </a>
          </div>

          {/* Hours + icon links */}
          <div className="flex flex-col gap-gutter-sm md:col-span-2">
            <h2 className={headingClass}>{footer.hoursHeading}</h2>
            <p className="font-body text-body-md text-dark-on-surface">
              <Copy>{business.hours}</Copy>
            </p>
            <ul className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
              {iconLinks().map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex size-10 items-center justify-center rounded-full border border-dark-outline text-dark-on-surface transition-colors duration-state-change hover:border-brand hover:text-brand"
                  >
                    <Icon name={link.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal line + small CMYK bar */}
        <div className="flex flex-col items-center justify-between gap-gutter-md pt-gutter-lg sm:flex-row">
          <p className="font-label text-label-sm text-dark-on-surface-variant">
            {footer.legal.replace("{year}", String(year))}
          </p>
          <div className="flex items-center gap-gutter-sm" aria-hidden="true">
            <span className="h-1.5 w-8 rounded-full bg-cyan" />
            <span className="h-1.5 w-8 rounded-full bg-brand" />
            <span className="h-1.5 w-8 rounded-full bg-yellow" />
            <span className="h-1.5 w-8 rounded-full bg-paper-white" />
          </div>
        </div>
      </div>
    </footer>
  );
}
