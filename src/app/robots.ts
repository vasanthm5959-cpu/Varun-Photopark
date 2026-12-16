import type { MetadataRoute } from "next";
import { business } from "@/content/site";

// Required so robots.txt is generated at build time with `output: "export"`.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", business.siteUrl).toString(),
  };
}
