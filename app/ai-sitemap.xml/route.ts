import { SITE_URL } from "@/lib/site";
import { getAllTreatmentSlugs } from "@/lib/treatments";
import { getAllLocationSlugs } from "@/lib/locations";
import { getAllPostSlugs } from "@/lib/blog/posts";
import { getAllGuideSlugs } from "@/lib/guides";
import { getAllCostSlugs } from "@/lib/costPages";
import { doctors } from "@/lib/doctors";

export async function GET() {
  const urls = [
    "/",
    "/about",
    "/services",
    "/guides",
    "/team",
    "/doctors/dr-prem-kumar",
    "/doctors/dr-rv-roshini",
    "/faqs",
    "/testimonials",
    "/reviews",
    "/patient-resources",
    "/contact",
    "/appointments",
    "/cost",
    "/emergency-dentist-yelahanka",
    "/sunday-dentist-yelahanka",
    "/kids-dentist-yelahanka",
    "/treatments/veneers",
    "/treatments/invisalign-first",
    "/llms.txt",
    "/llms-full.txt",
    "/ai-directives.txt",
    "/discovery.json",
    ...getAllGuideSlugs().map((s) => `/guides/${s}`),
    ...getAllTreatmentSlugs().map((s) => `/treatments/${s}`),
    ...getAllCostSlugs().map((s) => `/cost/${s}`),
    ...getAllLocationSlugs().map((s) => `/locations/${s}`),
    ...getAllPostSlugs().map((s) => `/blog/${s}`),
    ...doctors.map((d) => d.path),
  ];

  // Remove duplicate URLs
  const uniqueUrls = Array.from(new Set(urls));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls
  .map(
    (path) => `  <url>
    <loc>${SITE_URL}${path === "/" ? "" : path}</loc>
    <changefreq>weekly</changefreq>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
