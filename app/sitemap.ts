import type { MetadataRoute } from "next";

const SITE_URL = "https://faradaybess.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/about", "/blog", "/contact", "/careers"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: path === "/blog" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.7,
    })
  );
}
