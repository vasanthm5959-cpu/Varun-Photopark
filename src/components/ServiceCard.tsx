import Link from "next/link";
import type { Service } from "@/content/site";
import { Copy } from "./Copy";
import { Icon } from "./Icon";

interface ServiceCardProps {
  service: Service;
  /** Card surface: the bento alternates container and white paper. */
  surface?: "container" | "paper";
}

/** Home bento card: icon, title and blurb, linking to the service on /services. */
export function ServiceCard({ service, surface = "paper" }: ServiceCardProps) {
  const onContainer = surface === "container";
  return (
    <Link
      href={`/services/#${service.id}`}
      className={`group flex h-full flex-col justify-between gap-10 rounded-lg border border-light-outline p-gutter-lg transition-colors duration-state-change ease-state-change hover:border-light-on-surface sm:p-gutter-xl ${
        onContainer ? "bg-light-surface-container" : "bg-paper-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex size-12 items-center justify-center rounded-full border border-light-outline text-light-on-surface ${
            onContainer ? "bg-paper-white" : "bg-light-surface-container"
          }`}
        >
          <Icon name={service.icon} size={24} />
        </span>
        <Icon
          name="arrow-outward"
          size={24}
          className="text-light-primary transition-transform duration-state-change group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-headline text-headline-md text-light-on-surface">{service.title}</h3>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          <Copy>{service.blurb}</Copy>
        </p>
      </div>
    </Link>
  );
}
