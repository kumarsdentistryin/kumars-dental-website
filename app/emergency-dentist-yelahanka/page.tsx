import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import { SITE, SITE_URL, whatsappBookingUrl } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Emergency Dentist in Yelahanka, Bengaluru | Open 7 Days Till 9 PM",
  description:
    "Emergency dental clinic in Yelahanka New Town. Immediate relief for severe toothache, broken teeth, bleeding gums & swelling. Open 7 days till 9 PM. Call +91 81972 80019.",
  alternates: { canonical: `${SITE_URL}/emergency-dentist-yelahanka` },
  openGraph: {
    title: "Emergency Dentist in Yelahanka, Bengaluru | Open 7 Days Till 9 PM",
    description:
      "Immediate dental pain relief in Yelahanka New Town. Walk-in & same-day emergency appointments for acute toothache, trauma, and infections.",
    url: `${SITE_URL}/emergency-dentist-yelahanka`,
    images: [{ url: `${SITE_URL}${SITE.defaultOgImage}` }],
  },
};

const emergencyFaqs = [
  {
    question: "What qualifies as a dental emergency?",
    answer: "Severe unbearable toothache, facial swelling, continuous bleeding after extraction or injury, a knocked-out (avulsed) permanent tooth, broken or fractured teeth with exposed nerves, and acute abscesses."
  },
  {
    question: "Are walk-in emergency appointments available in Yelahanka?",
    answer: "Yes, Kumar's Microscopic Dental Care prioritizes dental emergencies. You can walk in to our clinic at No.12, 1st Floor, Attur Main Road, Yelahanka New Town, or call +91 81972 80019 for immediate guidance."
  },
  {
    question: "What should I do if a permanent tooth gets knocked out?",
    answer: "Handle the tooth only by the crown (do not touch the root). Rinse gently with cold milk or saline without scrubbing, and place it back in the socket or store it in a cup of cold milk. Rush to our clinic within 30–60 minutes for the highest re-implantation success rate."
  },
  {
    question: "Is Kumar's Microscopic Dental Care open on Sundays for emergencies?",
    answer: "Yes, our clinic is open every Sunday from 10:00 AM to 9:00 PM, providing uninterrupted emergency coverage."
  },
  {
    question: "How do you relieve acute toothache quickly?",
    answer: "We use computer-controlled gentle local anesthesia for rapid, targeted pain elimination, followed by diagnostic digital X-rays and immediate pulpotomy or microscopic root canal therapy to eliminate infection."
  }
];

export default function EmergencyDentistPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Emergency Dentist Yelahanka", path: "/emergency-dentist-yelahanka" },
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${SITE_URL}/emergency-dentist-yelahanka#webpage`,
        url: `${SITE_URL}/emergency-dentist-yelahanka`,
        name: "Emergency Dentist in Yelahanka, Bengaluru",
        description: "Same-day urgent dental appointments for acute tooth pain, trauma, and swelling in Yelahanka New Town.",
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
      },
      breadcrumbSchema(crumbs),
      faqSchema(emergencyFaqs),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={pageSchema} />

      <section className="bg-[#F3EFE6] border-b border-[#E5DFC9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-red-100 border border-red-200 rounded-full text-red-800 text-xs font-semibold uppercase tracking-wider">
            Urgent Dental Care · Open 7 Days Till 9 PM
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123C33] mt-3 tracking-tight">
            Emergency Dentist in Yelahanka
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#354A42] max-w-3xl leading-relaxed">
            Immediate relief for severe toothache, broken crowns, dental abscesses, trauma, and knocked-out teeth. Carl Zeiss microscope diagnostic assessment and same-day pain control.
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
              href={whatsappBookingUrl("Hi, I need an urgent dental appointment.")}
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
          <QuickCallbackForm defaultChoice="For me" />
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-10">
          
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Rapid Emergency Dental Protocols in Yelahanka New Town
            </h2>
            <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
              Severe dental pain shouldn&apos;t wait. At Kumar&apos;s Microscopic Dental Care, we reserve emergency slots every day to address acute toothaches, pediatric dental trauma, dislodged crowns, and sudden facial swellings. With 25x surgical microscopy and computer-assisted gentle anesthesia, Dr. Prem Kumar R (MDS) and Dr. RV Roshini (MDS) identify and relieve the source of pain immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Common Emergencies We Treat</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Acute unbearable tooth pain (pulpitis)</li>
                <li>• Knocked-out or displaced teeth from sports or falls</li>
                <li>• Cracked, chipped, or broken teeth with exposed nerve</li>
                <li>• Acute facial or gum swelling and abscesses</li>
                <li>• Broken dentures or dislodged crowns and bridges</li>
                <li>• Severe bleeding following tooth trauma or extraction</li>
              </ul>
            </div>

            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Immediate First-Aid Steps</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Severe Toothache:</strong> Rinse with warm water; never place aspirin on gums.</li>
                <li>• <strong>Knocked-out Tooth:</strong> Store in cold milk and reach clinic within 60 mins.</li>
                <li>• <strong>Facial Swelling:</strong> Apply cold compress to outside of cheek; call us immediately.</li>
                <li>• <strong>Broken Crown:</strong> Keep the fragment safe and bring it to your appointment.</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Emergency Dental FAQs
            </h2>
            <div className="space-y-4">
              {emergencyFaqs.map((faq, idx) => (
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

          <div className="p-6 bg-slate-100 rounded-xl text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Facing a Dental Emergency Right Now?
            </h3>
            <p className="text-slate-600 mb-4 text-sm sm:text-base">
              Our clinic is located at No.12, 1st Floor, Attur Main Road, Yelahanka New Town.
            </p>
            <a
              href="tel:+918197280019"
              className="inline-block px-6 py-3 rounded-lg bg-red-600 hover:bg-red-500 font-bold text-white shadow transition"
            >
              Call +91 81972 80019 Directly
            </a>
          </div>

        </div>
      </section>
    </SiteShell>
  );
}

