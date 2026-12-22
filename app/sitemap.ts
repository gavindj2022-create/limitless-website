import type { MetadataRoute } from "next";

const baseUrl = "https://golimitlessagi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ["", "weekly", 1],
    ["/reviews", "monthly", 0.9],
    ["/work", "monthly", 0.8],
    ["/tree-services", "monthly", 0.8],
    ["/about", "monthly", 0.7],
    ["/faq", "monthly", 0.7],
    ["/book", "monthly", 0.9],
    ["/privacy", "yearly", 0.3],
    ["/terms", "yearly", 0.3],
    ["/sms-terms", "yearly", 0.3],
    ["/results-disclaimer", "yearly", 0.3],
    ["/data-protection", "yearly", 0.3],
  ] as const;

  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-12-09T00:00:00-06:00"),
    changeFrequency,
    priority,
  }));
}
