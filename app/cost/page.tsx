import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import { SITE, SITE_URL } from "@/lib/site";
import { costPages } from "@/lib/costPages";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Dental Treatment Cost & Price Guides in Yelahanka | Kumar's Microscopic Dental Care",
  description:
    "Explore transparent dental treatment costs in Yelahanka, Bengaluru. Root canal, dental implants, Invisalign, braces, zirconia crowns, and pediatric dentistry. Call +91 81972 80019.",
  alternates: { canonical: `${SITE_URL}/cost` },
  openGraph: {
    title: "Dental Treatment Cost & Price Guides in Yelahanka | Kumar's Microscopic Dental Care",
    description:
      "Explore transparent dental treatment costs in Yelahanka, Bengaluru. Root canal, dental implants, Invisalign, braces, zirconia crowns, and pediatric dentistry.",
    url: `${SITE_URL}/cost`,
    images: [{ url: `${SITE_URL}${SITE.defaultOgImage}` }],
  },
};

export default function CostIndexPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Cost Guides", path: "/cost" },
  ];

  const indexSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/cost#webpage`,
        url: `${SITE_URL}/cost`,
        name: "Dental Treatment Cost Guides in Yelahanka, Bengaluru",
        description: "Transparent pricing factors, EMI plans, and clinical procedures in Yelahanka New Town.",
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
      },
      breadcrumbSchema(crumbs),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={indexSchema} />

      <section className="bg-[#F3EFE6] border-b border-[#E5DFC9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-[#EAE5D8] border border-[#E5DFC9] rounded-full text-[#28594A] text-xs font-semibold uppercase tracking-wider">
            Fee Transparency · Yelahanka New Town
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123C33] mt-3 tracking-tight">
            Transparent Dental Treatment Pricing in Yelahanka
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#354A42] max-w-3xl leading-relaxed">
            Detailed clinical cost guides for microscope-assisted root canals, dental implants, clear aligners, orthodontic braces, monolithic zirconia crowns, and pediatric dental care.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <QuickCallbackForm defaultChoice="For me" />
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {costPages.map((page) => (
              <div
                key={page.slug}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
                  Pricing Guide
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {page.treatmentName}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {page.overview.slice(0, 140)}...
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    MDS Specialist Care
                  </span>
                  <Link
                    href={`/cost/${page.slug}`}
                    className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    View Cost Guide →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

