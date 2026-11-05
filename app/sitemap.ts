import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllTreatmentSlugs } from "@/lib/treatments";
import { getAllLocationSlugs } from "@/lib/locations";
import { getAllPostSlugs } from "@/lib/blog/posts";
import { doctors } from "@/lib/doctors";
import { getAllGuideSlugs } from "@/lib/guides";
import { getAllCostSlugs } from "@/lib/costPages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/team",
    "/blog",
    "/contact",
    "/appointments",
    "/faqs",
    "/testimonials",
    "/reviews",
    "/patient-resources",
    "/locations",
    "/guides",
    "/cost",
    "/emergency-dentist-yelahanka",
    "/sunday-dentist-yelahanka",
    "/kids-dentist-yelahanka",
    "/treatments/veneers",
    "/treatments/invisalign-first",
  ].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "/blog" ? "daily" : "weekly",
    priority:
      path === ""
        ? 1
        : path === "/services" || path === "/appointments" || path === "/emergency-dentist-yelahanka"
        ? 0.9
        : 0.7,
  }));

  const treatments = getAllTreatmentSlugs()
    .filter((slug) => slug !== "veneers" && slug !== "invisalign-first")
    .map((slug) => ({
      url: `${base}/treatments/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }));

  const costRoutes = getAllCostSlugs().map((slug) => ({
    url: `${base}/cost/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const locations = getAllLocationSlugs().map((slug) => ({
    url: `${base}/locations/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const doctorRoutes = doctors.map((d) => ({
    url: `${base}${d.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const posts = getAllPostSlugs().map((slug) => ({
    url: `${base}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const guides = getAllGuideSlugs().map((slug) => ({
    url: `${base}/guides/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [
    ...staticRoutes,
    ...treatments,
    ...costRoutes,
    ...locations,
    ...doctorRoutes,
    ...posts,
    ...guides,
  ];
}
