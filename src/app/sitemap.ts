import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/site";

const BASE = "https://ylia.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"], ["/products", 0.9, "weekly"], ["/work-with-us", 0.9, "monthly"],
    ["/about", 0.7, "monthly"], ["/log", 0.7, "weekly"], ["/global-buyers", 0.8, "monthly"],
    ["/contact", 0.8, "yearly"], ["/privacy", 0.3, "yearly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: BASE + path, priority, changeFrequency })),
    ...PRODUCTS.filter((p) => p.detail).map((p) => ({ url: `${BASE}/products/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ];
}
