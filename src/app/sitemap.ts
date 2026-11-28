import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { SERVICES } from "@/data/services";
import { AWARENESS_ARTICLES } from "@/data/awareness";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-11-28";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/awareness",
    "/research",
    "/podcast",
    "/faq",
    "/contact",
  ].map((route) => ({
    url: `${SITE_CONFIG.domain}${route}`,
    lastModified,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${SITE_CONFIG.domain}/services/${s.slug}`,
    lastModified,
  }));

  const awarenessRoutes = AWARENESS_ARTICLES.map((a) => ({
    url: `${SITE_CONFIG.domain}/awareness/${a.slug}`,
    lastModified,
  }));

  return [...staticRoutes, ...serviceRoutes, ...awarenessRoutes];
}
