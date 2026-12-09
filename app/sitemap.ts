import type { MetadataRoute } from "next";
import { SITE_URL, legalNav } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`;
  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/airlines"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/cruises"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/cabs"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/about"), changeFrequency: "yearly", priority: 0.6 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.7 },
    ...legalNav.map((l) => ({
      url: url(l.href),
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
