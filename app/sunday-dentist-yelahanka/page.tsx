import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import { SITE, SITE_URL, whatsappBookingUrl } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Sunday Dentist in Yelahanka, Bengaluru | Open Sunday 10 AM – 9 PM",
  description:
    "Looking for a dental clinic open on Sunday in Yelahanka? Kumar's Microscopic Dental Care is open all 7 days from 10 AM to 9 PM. Call +91 81972 80019.",
  alternates: { canonical: `${SITE_URL}/sunday-dentist-yelahanka` },
  openGraph: {
    title: "Sunday Dentist in Yelahanka, Bengaluru | Open Sunday 10 AM – 9 PM",
    description:
      "Full-service family and pediatric dental care available every Sunday from 10:00 AM to 9:00 PM on Attur Main Road, Yelahanka New Town.",
    url: `${SITE_URL}/sunday-dentist-yelahanka`,
    images: [{ url: `${SITE_URL}${SITE.defaultOgImage}` }],
  },
};

const sundayFaqs = [
  {
    question: "Is Kumar's Microscopic Dental Care open on Sunday in Yelahanka?",
    answer: "Yes, our clinic is open every Sunday from 10:00 AM to 9:00 PM, operating with full clinical and diagnostic capabilities."
  },
  {
    question: "Do you charge extra fees for Sunday dental appointments?",
    answer: "No. Standard consultation and procedure charges apply on Sundays. There are zero weekend surcharges."
  },
  {
    question: "Are specialist doctors available on Sundays?",
    answer: "Yes, Dr. Prem Kumar R (MDS Pediatric Dentist) and Dr. RV Roshini (MDS Prosthodontist) consult on Sundays for kids dentistry, microscopic root canals, and crowns."
  },
  {
    question: "Can working professionals get root canals done on Sunday?",
    answer: "Yes, our single-visit microscope-assisted root canal treatments are ideal for busy working individuals who cannot visit during weekdays."
  },
  {
    question: "How can I book a Sunday appointment?",
    answer: "You can book directly via our online callback form, call +91 81972 80019, or message via WhatsApp at +91 81972 80019."
  }
];

export default function SundayDentistPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Sunday Dentist Yelahanka", path: "/sunday-dentist-yelahanka" },
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/sunday-dentist-yelahanka#webpage`,
        url: `${SITE_URL}/sunday-dentist-yelahanka`,
        name: "Sunday Dentist in Yelahanka, Bengaluru",
        description: "Open all Sundays from 10:00 AM to 9:00 PM for family dental appointments and emergencies.",
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
      },
      breadcrumbSchema(crumbs),
      faqSchema(sundayFaqs),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={pageSchema} />

      <section className="bg-[#F3EFE6] border-b border-[#E5DFC9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-[#EAE5D8] border border-[#E5DFC9] rounded-full text-[#28594A] text-xs font-semibold uppercase tracking-wider">
            Open All 7 Days · Sunday 10:00 AM – 9:00 PM
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123C33] mt-3 tracking-tight">
            Sunday Dentist in Yelahanka
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#354A42] max-w-3xl leading-relaxed">
            Full clinical team available on Sundays for families, IT professionals, students, and emergency toothache relief. No weekend surcharge.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <QuickCallbackForm defaultChoice="For me" />
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-10">
          
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Why Sunday Dental Appointments Make Life Easier
            </h2>
            <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
              Weekday schedules are packed with office meetings, traffic commutes, and school classes. At Kumar&apos;s Microscopic Dental Care, our Sunday clinic hours (10:00 AM to 9:00 PM) allow you and your family to receive unhurried, specialist dental care without taking time off work or pulling kids out of school.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-base">For Children & Students</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Schedule routine cavity checkups, fluoride varnishes, and braces reviews without missing school tests or tuition.
              </p>
            </div>
            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-base">For Working Adults</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Single-visit microscope-assisted root canals, tooth cleanings, and digital smile scans without taking earned leave.
              </p>
            </div>
            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-base">For Elderly Parents</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Relaxed Sunday visits with ample doorstep parking, allowing children to accompany senior parents comfortably.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Sunday Dental FAQs
            </h2>
            <div className="space-y-4">
              {sundayFaqs.map((faq, idx) => (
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

        </div>
      </section>
    </SiteShell>
  );
}

