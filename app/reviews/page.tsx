import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import { SITE, SITE_URL } from "@/lib/site";
import { patientReviews } from "@/lib/reviews";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Patient Reviews & Testimonials | Kumar's Microscopic Dental Care Yelahanka",
  description:
    "Read authentic patient reviews for Kumar's Microscopic Dental Care in Yelahanka New Town. Verified Google patient feedback for Dr. Prem Kumar R & Dr. RV Roshini.",
  alternates: { canonical: `${SITE_URL}/reviews` },
  openGraph: {
    title: "Patient Reviews & Testimonials | Kumar's Microscopic Dental Care Yelahanka",
    description:
      "Read authentic patient reviews for Kumar's Microscopic Dental Care in Yelahanka New Town. Verified Google patient feedback.",
    url: `${SITE_URL}/reviews`,
    images: [{ url: `${SITE_URL}${SITE.defaultOgImage}` }],
  },
};

export default function ReviewsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Reviews", path: "/reviews" },
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/reviews#webpage`,
        url: `${SITE_URL}/reviews`,
        name: "Patient Reviews | Kumar's Microscopic Dental Care",
        description: "Verified patient feedback from Google reviews for Kumar's Microscopic Dental Care, Yelahanka.",
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
      },
      breadcrumbSchema(crumbs),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={pageSchema} />

      <section className="bg-gradient-to-r from-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-4 tracking-tight">
            Patient Stories & Google Reviews
          </h1>
          <p className="mt-3 text-lg text-blue-100 max-w-3xl leading-relaxed">
            Real feedback from patients treated at Kumar&apos;s Microscopic Dental Care on Attur Main Road, Yelahanka New Town.
          </p>
          <div className="mt-5">
            <a
              href="https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 font-semibold text-white text-sm shadow transition"
            >
              <span>View Live Google Business Profile Reviews</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <QuickCallbackForm defaultChoice="For me" />
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-600">
            Note: All testimonials displayed below are authentic patient reviews shared on Google for Kumar&apos;s Microscopic Dental Care, Yelahanka New Town. In accordance with ethical healthcare standards and Google review policies, individual ratings are not aggregated.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {patientReviews.map((review, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-slate-900 text-base">
                      {review.author}
                    </span>
                    <span className="text-xs text-slate-400">
                      {review.date}
                    </span>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed italic mb-4">
                    &ldquo;{review.body}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-blue-600 capitalize">
                    {review.category} Care
                  </span>
                  <span>Google Verified Patient</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <a
              href="https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition"
            >
              Read All Verified Google Reviews on Google Maps →
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

