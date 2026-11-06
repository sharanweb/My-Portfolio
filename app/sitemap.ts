import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/urls";

/** The portfolio is a single page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl(), changeFrequency: "monthly", priority: 1 }];
}
