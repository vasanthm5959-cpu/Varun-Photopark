import type { Metadata } from "next";
import { business } from "@/content/site";

/** Social share image (1200x630). Relative to `metadataBase` in the root layout. */
const shareImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: `${business.name} logo`,
};

/**
 * Per-page metadata: exact title (no template suffix), description, canonical URL
 * and Open Graph / Twitter basics. `path` is the route with a trailing slash, e.g. "/services/".
 */
export function pageMetadata(
  { title, description }: { title: string; description: string },
  path: string,
): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: business.name,
      type: "website",
      locale: "en",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}
