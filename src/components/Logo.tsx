import Image from "next/image";
import Link from "next/link";
import { business } from "@/content/site";

/**
 * The logo is red artwork, so (as in the design) it sits on a paper-coloured pill
 * to stay legible on ink surfaces.
 */
export function Logo({
  className = "rounded-full",
  height = 40,
}: {
  /** Pass a `rounded-*` class to change the pill shape. */
  className?: string;
  height?: number;
}) {
  return (
    <Link
      href="/"
      aria-label={`${business.name} home`}
      className={`inline-flex shrink-0 items-center bg-paper-white px-gutter-md py-gutter-xs ${className}`}
    >
      <Image
        src="/images/logo/logo.png"
        alt={`${business.name} logo`}
        width={779}
        height={755}
        priority
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
