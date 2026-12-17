import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.contact.website;
  const routes = ["/", "/services/", "/products/", "/about/", "/careers/", "/blog/", "/contact/"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
