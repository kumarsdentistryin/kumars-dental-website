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
    "Specialist kids dentist in Yelahanka New Town. Dr. Prem Kumar R (MDS Paedodontics, KSDC 47094 A). Gentle anesthesia, gentle child care. Call +91 81972 80019.",
  alternates: { canonical: `${SITE_URL}/kids-dentist-yelahanka` },
  openGraph: {
    title: "Pediatric Dentist in Yelahanka, Bengaluru | Dr. Prem Kumar R (MDS)",
    description:
      "Gentle child dental clinic in Yelahanka. Preventive fluoride, gentle fillings, pulpectomies & space maintainers by university-trained MDS specialist.",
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
    answer: "Dr. Prem Kumar R uses the 'Tell-Show-Do' technique, positive reinforcement, and computerized gentle local anesthesia in a colorful, child-welcoming environment."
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

      <section className="bg-[#F3EFE6] border-b border-[#E5DFC9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-[#EAE5D8] border border-[#E5DFC9] rounded-full text-[#28594A] text-xs font-semibold uppercase tracking-wider">
            MDS Pediatric Dentist · Yelahanka New Town
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123C33] mt-3 tracking-tight">
            Pediatric Dentist in Yelahanka
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#354A42] max-w-3xl leading-relaxed">
            Gentle, specialized pediatric dental care led by Dr. Prem Kumar R (MDS Paedodontics). Comfortable fillings, pulpectomy, stainless steel crowns, fluoride protection, and smile correction for children.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <a
              href={`tel:${SITE.phones.primaryTel}`}
              className="inline-flex items-center justify-center bg-[#184E42] hover:bg-[#123C33] text-[#FAF9F5] font-semibold px-7 py-3.5 rounded-full transition shadow-sm text-sm sm:text-base w-full sm:w-auto"
            >
              Call Now (+91 81972 80019)
            </a>
            <a
              href="#quick-callback"
              className="inline-flex items-center justify-center bg-[#FAF9F5] hover:bg-[#EEEEE3] text-[#184E42] border border-[#184E42]/40 font-semibold px-6 py-3.5 rounded-full transition text-sm sm:text-base w-full sm:w-auto"
            >
              Get a 10-Min Call Back
            </a>
            <a
              href={whatsappBookingUrl("Hi, I'd like to book a kids dental consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-medium text-[#5C6E66] hover:text-[#184E42] transition underline underline-offset-4"
            >
              WhatsApp (optional)
            </a>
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

