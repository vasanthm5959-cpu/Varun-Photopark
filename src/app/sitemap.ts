import type { MetadataRoute } from "next";
import { business, nav } from "@/content/site";

// Required so the sitemap is generated at build time with `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map(({ href }) => ({
    url: new URL(href, business.siteUrl).toString(),
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.7,
  }));
}
