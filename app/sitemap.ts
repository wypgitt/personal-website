import type { MetadataRoute } from "next";

import { getAllEssays } from "@/lib/essays";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const essays = getAllEssays().map((essay) => ({
    url: `${SITE_URL}/essays/${essay.slug}`,
    lastModified: essay.date ? new Date(essay.date) : undefined,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/essays`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...essays,
  ];
}
