import type { MetadataRoute } from "next";

const SITE = "https://pinehills.edu.pk";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/recognition",
    "/academics",
    "/academics/nursing",
    "/academics/allied-health",
    "/academics/faculty",
    "/admissions",
    "/admissions/fee-structure",
    "/apply",
    "/campus-life",
    "/news",
    "/contact",
  ];
  return routes.map((route) => ({
    url: `${SITE}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/news" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/academics") || route.startsWith("/admissions") ? 0.8 : 0.6,
  }));
}
