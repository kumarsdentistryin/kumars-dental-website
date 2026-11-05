import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { patientGuides } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Clinical Patient Guides | Kumar's Microscopic Dental Care Bengaluru",
  description:
    "Evidence-based dental guides on root canal cost factors, microscopic RCT, pediatric dentistry, clear aligners, and dental emergencies by Dr. Prem Kumar R, MDS.",
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: {
    title: "Clinical Patient Guides | Kumar's Microscopic Dental Care",
    description:
      "Evidence-based dental guides reviewed by Dr. Prem Kumar R, MDS. Understand procedures, costs, and prevention clearly.",
    url: `${SITE_URL}/guides`,
  },
};

export default function GuidesIndexPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Patient Guides", path: "/guides" },
  ];

  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <section className="bg-[#F3EFE6] border-b border-[#E5DFC9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAE5D8] text-[#28594A] text-xs font-semibold tracking-wider uppercase mb-3">Patient Knowledge</span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123C33] tracking-tight">Patient Guides</h1>
          <p className="mt-3.5 text-base sm:text-lg text-[#354A42] max-w-2xl mx-auto">Comprehensive clinical guides on treatments, preparation, aftercare, and costs.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={crumbs} />

        <div className="grid gap-6 mt-8">
          {patientGuides.map((guide) => (
            <article
              key={guide.slug}
              className="border border-slate-200 rounded-xl p-6 bg-white hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded inline-block mb-3">
                  {guide.relatedTreatmentName}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-blue-600 transition-colors">
                    {guide.title}
                  </Link>
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {guide.directAnswer}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Medically reviewed by Dr. Prem Kumar R, MDS</span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="font-semibold text-blue-600 hover:underline flex items-center gap-1"
                >
                  Read full guide →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
