import type { MetadataRoute } from "next";
import { products } from "@/lib/data";
import { farms, blogPosts } from "@/lib/data-extended";

const BASE_URL = "https://agriflow-drab.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/products",
    "/marketplace",
    "/processing",
    "/farms",
    "/dashboard",
    "/orders",
    "/inventory",
    "/weather",
    "/blog",
    "/pricing",
    "/faq",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes = products.map((p) => ({
    url: `${BASE_URL}/products/${p.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const farmRoutes = farms.map((f) => ({
    url: `${BASE_URL}/farms/${f.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${BASE_URL}/blog/${b.slug}`,
    lastModified: new Date(b.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...productRoutes, ...farmRoutes, ...blogRoutes];
}
