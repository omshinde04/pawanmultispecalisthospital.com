import { getSiteUrl } from "@/lib/hospital";

export default function sitemap() {
  const baseUrl = getSiteUrl();
  const routes = [
    "",
    "/about",
    "/services",
    "/doctors",
    "/facilities",
    "/appointment",
    "/contact",
    "/privacy-policy",
    "/disclaimer",
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/appointment" ? 0.9 : 0.8,
  }));
}
