import type { MetadataRoute } from "next";
import { SERVICE_PILLARS } from "@/data/retainer";

const BASE = "https://aknexus.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/how-it-works", "/work", "/pricing", "/about", "/contact", "/book"];
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...SERVICE_PILLARS.map((s) => ({ url: `${BASE}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
