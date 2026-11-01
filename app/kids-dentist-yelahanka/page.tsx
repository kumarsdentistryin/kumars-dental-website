import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import { SITE, SITE_URL, whatsappBookingUrl } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pediatric Dentist in Yelahanka, Bengaluru | Dr. Prem Kumar R (MDS)",
  description:
    "Specialist kids dentist in Yelahanka New Town. Dr. Prem Kumar R (MDS Paedodontics, KSDC 47094 A). Painless anesthesia, gentle child care. Call +91 81972 80019.",
  alternates: { canonical: `${SITE_URL}/kids-dentist-yelahanka` },
  openGraph: {
    title: "Pediatric Dentist in Yelahanka, Bengaluru | Dr. Prem Kumar R (MDS)",
    description:
      "Gentle child dental clinic in Yelahanka. Preventive fluoride, painless fillings, pulpectomies & space maintainers by university-trained MDS specialist.",
    url: `${SITE_URL}/kids-dentist-yelahanka`,
    images: [{ url: `${SITE_URL}${SITE.defaultOgImage}` }],
  },
};

const kidsFaqs = [
  {
    question: "At what age should a child have their first dental visit?",
    answer: "Both the Indian Society of Pedodontics and Preventive Dentistry and international pediatric academies recommend the first visit by age 1 or within 6 months of the first baby tooth erupting."
  },
  {
    question: "Who treats children at Kumar's Microscopic Dental Care?",
    answer: "All pediatric patients are treated personally by Dr. Prem Kumar R — BDS (RGUHS), MDS Paedodontics and Preventive Dentistry (Ramaiah University of Applied Sciences, 2023), KSDC Reg. 47094 A."
  },
  {
    question: "How do you treat anxious or fearful children?",
    answer: "Dr. Prem Kumar R uses the 'Tell-Show-Do' technique, positive reinforcement, and computerized painless local anesthesia in a colorful, child-welcoming environment."
  },
  {
    question: "Why should we save decayed milk teeth with pulpectomy instead of extracting them?",
    answer: "Baby teeth hold natural space for upcoming permanent teeth and are crucial for clear speech and proper nutrition. Premature loss often causes severe crowding and orthodontic issues."
  },
  {
    question: "Are you open on Sundays for kids dental visits?",
    answer: "Yes, we are open on Sundays from 10:00 AM to 9:00 PM, allowing kids to visit without missing school or extracurricular classes."
  }
];

export default function KidsDentistPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Kids Dentist Yelahanka", path: "/kids-dentist-yelahanka" },
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${SITE_URL}/kids-dentist-yelahanka#webpage`,
        url: `${SITE_URL}/kids-dentist-yelahanka`,
        name: "Pediatric Dentist in Yelahanka, Bengaluru",
        description: "Specialist children's dental care by Dr. Prem Kumar R (MDS Pediatric Dentist) in Yelahanka New Town.",
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
      },
      breadcrumbSchema(crumbs),
      faqSchema(kidsFaqs),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={pageSchema} />

      <section className="bg-gradient-to-r from-sky-900 via-blue-900 to-indigo-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-blue-900/40">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-sky-500/20 border border-sky-400/30 rounded-full text-sky-200 text-xs font-semibold uppercase tracking-wider">
            MDS Pediatric Dentist · Yelahanka New Town
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight">
            Pediatric Dentist in Yelahanka
          </h1>
          <p className="mt-3 text-lg text-sky-100 max-w-3xl leading-relaxed">
            MDS Pediatric & Preventive Dentist Dr. Prem Kumar R · Attur Main Road, Yelahanka New Town · Open till 9 PM, all 7 days including Sundays.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs sm:text-sm text-sky-200">
            <span className="px-3 py-1 rounded-full bg-slate-800/60 border border-slate-700">MDS + KSDC Reg. 47094 A</span>
            <span className="px-3 py-1 rounded-full bg-slate-800/60 border border-slate-700">Child-Friendly Painless Anaesthesia</span>
            <span className="px-3 py-1 rounded-full bg-slate-800/60 border border-slate-700">Digital Low-Dose X-Ray</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:+918197280019"
              className="px-6 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold text-white shadow-md transition text-base"
            >
              Call +91 81972 80019
            </a>
            <a
              href={whatsappBookingUrl(
                "Hi, I'd like to book a kids dental appointment with Dr. Prem Kumar R at Kumar's Microscopic Dental Care."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-lg bg-teal-600 hover:bg-teal-500 font-semibold text-white shadow-md transition text-sm"
            >
              WhatsApp to Book
            </a>
            <Link
              href="/treatments/children-dentistry"
              className="px-5 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold text-blue-200 border border-slate-700 transition text-sm"
            >
              Full Clinical Details →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <QuickCallbackForm defaultChoice="For my child" />
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-10">
          
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Specialist Child Dental Care Without Fear or Tears
            </h2>
            <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
              Children are not just miniature adults—their oral anatomy, milk tooth pulp structures, and psychological needs demand focused expertise. Dr. Prem Kumar R completed his MDS in Paedodontics and Preventive Dentistry from Ramaiah University of Applied Sciences, spending years mastering child psychology, habit cessation, and non-traumatic clinical treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Pediatric Treatments Offered</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Infant oral health screening and teething advice</li>
                <li>• Fluoride varnish and pit & fissure caries sealants</li>
                <li>• Tooth-colored composite and GIC cavity restorations</li>
                <li>• Milk tooth root canals (pulpectomy) with crowns</li>
                <li>• Space maintainers for prematurely lost baby teeth</li>
                <li>• Thumb-sucking and mouth-breathing habit interceptors</li>
              </ul>
            </div>

            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Child-First Comfort Features</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Computerized Anesthesia:</strong> Eliminates the sting of traditional injections.</li>
                <li>• <strong>Friendly Ambiance:</strong> No intimidating medical jargon or threatening instruments.</li>
                <li>• <strong>Parental Guidance:</strong> Clear explanations of dental developmental milestones.</li>
                <li>• <strong>Sunday Availability:</strong> Open all 7 days till 9:00 PM for easy family scheduling.</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Pediatric Dentistry FAQs
            </h2>
            <div className="space-y-4">
              {kidsFaqs.map((faq, idx) => (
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

          <div className="p-6 bg-blue-50 rounded-xl text-center border border-blue-100">
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Schedule Your Child&apos;s Friendly Dental Checkup
            </h3>
            <p className="text-slate-600 mb-4 text-sm sm:text-base">
              No.12, 1st Floor, Attur Main Road, Attur Layout, Yelahanka New Town, Bengaluru.
            </p>
            <a
              href="tel:+918197280019"
              className="inline-block px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold text-white shadow transition"
            >
              Call Dr. Prem Kumar R: +91 81972 80019
            </a>
          </div>

        </div>
      </section>
    </SiteShell>
  );
}

