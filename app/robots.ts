import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/settings", "/notifications", "/api/", "/auth/"],
    },
    sitemap: "https://agriflow-drab.vercel.app/sitemap.xml",
  };
}
