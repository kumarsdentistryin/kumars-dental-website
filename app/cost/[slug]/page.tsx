import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import { SITE, SITE_URL, whatsappBookingUrl } from "@/lib/site";
import { getCostPage, getAllCostSlugs, costPages } from "@/lib/costPages";
import { doctors } from "@/lib/doctors";
import {
  breadcrumbSchema,
  faqSchema,
  doctorPhysicianSchema,
} from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getCostPage(slug);
  if (!page) return { title: "Cost Guide Not Found" };
  const url = `${SITE_URL}/cost/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      images: [{ url: `${SITE_URL}${SITE.defaultOgImage}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [`${SITE_URL}${SITE.defaultOgImage}`],
    },
  };
}

export default async function CostDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getCostPage(slug);
  if (!page) notFound();

  const doctor = doctors.find((d) => d.id === page.doctorAuthorId) || doctors[0];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Cost Guides", path: "/cost" },
    { name: page.treatmentName, path: `/cost/${page.slug}` },
  ];

  const costPageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/cost/${page.slug}#webpage`,
        url: `${SITE_URL}/cost/${page.slug}`,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
        breadcrumb: { "@id": `${SITE_URL}/cost/${page.slug}#breadcrumb` },
      },
      breadcrumbSchema(crumbs),
      faqSchema(page.faqs),
      doctorPhysicianSchema(doctor),
    ],
  };

  const otherCostPages = costPages.filter((p) => p.slug !== page.slug);

  return (
    <SiteShell>
      <JsonLd data={costPageSchema} />

      {/* Hero */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-blue-900/40">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-200 text-xs font-semibold uppercase tracking-wider">
            Transparent Pricing Guide · Yelahanka
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-lg text-blue-100 max-w-3xl leading-relaxed">
            {page.subline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
            <span>Written & Reviewed by: <strong>{doctor.name}</strong> ({doctor.credentials})</span>
            <span>·</span>
            <span>Attur Main Road, Yelahanka New Town</span>
            <span>·</span>
            <span>Open 10 AM – 9 PM (All 7 Days)</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:+918197280019"
              className="px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-semibold text-white shadow-md transition"
            >
              Call +91 81972 80019
            </a>
            <a
              href={whatsappBookingUrl(
                `Hi, I have a query regarding ${page.treatmentName} cost at Kumar's Microscopic Dental Care.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-teal-600 hover:bg-teal-500 font-semibold text-white shadow-md transition"
            >
              WhatsApp to Inquire
            </a>
            <Link
              href={`/treatments/${page.relatedTreatmentSlug}`}
              className="px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold text-blue-200 border border-slate-700 transition"
            >
              View Clinical Treatment Details →
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Callback Section */}
      <section className="bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <QuickCallbackForm
            defaultChoice={page.doctorAuthorId === "prem" ? "For my child" : "For me"}
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Overview */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Overview of {page.treatmentName} Pricing
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              {page.overview}
            </p>
            <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-600 rounded-r text-sm text-blue-950">
              <strong>Clinical Note:</strong> {page.priceNote}
            </div>
          </div>

          {/* Cost Breakdown Table */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Estimated Cost Ranges in Yelahanka
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-lg shadow-xs">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-100 text-slate-700 font-semibold">
                  <tr>
                    <th scope="col" className="px-4 py-3 sm:px-6">Procedure / Variation</th>
                    <th scope="col" className="px-4 py-3 sm:px-6">Estimated Cost</th>
                    <th scope="col" className="px-4 py-3 sm:px-6">Clinical Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {page.costTable.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                      <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">
                        {row.item}
                      </td>
                      <td className="px-4 py-3.5 sm:px-6 font-semibold text-blue-700">
                        {row.range}
                      </td>
                      <td className="px-4 py-3.5 sm:px-6 text-slate-600">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-2 italic">
              * Exact quotes are provided following comprehensive clinical examination and digital radiograph (X-ray) evaluation.
            </p>
          </div>

          {/* Factors Affecting Cost */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Key Factors Influencing {page.treatmentName} Cost
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {page.factorsAffectingCost.map((factor, idx) => (
                <div key={idx} className="p-4 rounded-lg border border-slate-200 bg-slate-50/60">
                  <h3 className="font-semibold text-slate-900 text-base mb-1">
                    {factor.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {factor.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              What Is Included at Kumar&apos;s Microscopic Dental Care
            </h2>
            <ul className="space-y-2.5">
              {page.whatsIncluded.map((inc, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment & EMI Options */}
          <div className="p-6 rounded-xl bg-gradient-to-r from-blue-50 to-slate-50 border border-blue-100">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Payment Flexibility, 0% EMI & Insurance Assistance
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {page.emiAndInsurance}
            </p>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions About {page.treatmentName} Cost
            </h2>
            <div className="space-y-4">
              {page.faqs.map((faq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg p-5 bg-white">
                  <h3 className="font-semibold text-slate-900 text-base mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Other Cost Guides */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">
              Explore Other Treatment Cost Guides in Yelahanka
            </h3>
            <div className="flex flex-wrap gap-2">
              {otherCostPages.map((other) => (
                <Link
                  key={other.slug}
                  href={`/cost/${other.slug}`}
                  className="px-3.5 py-2 text-xs sm:text-sm bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700 rounded-md border border-slate-200 transition"
                >
                  {other.treatmentName} Cost →
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>
    </SiteShell>
  );
}

