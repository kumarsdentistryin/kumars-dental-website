import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import TreatmentQuickFacts from "@/components/TreatmentQuickFacts";
import { SITE, SITE_URL, whatsappBookingUrl } from "@/lib/site";
import { getDoctor } from "@/lib/doctors";
import { breadcrumbSchema, faqSchema, doctorPhysicianSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Invisalign First for Kids in Yelahanka | Early Alignment | Kumar's Dental",
  description:
    "Invisalign First early teeth alignment for children aged 6–10 in Yelahanka. Evaluated by Dr. Prem Kumar R & Dr. RV Roshini. iTero 3D digital scans.",
  alternates: { canonical: `${SITE_URL}/treatments/invisalign-first` },
  openGraph: {
    title: "Invisalign First for Kids in Yelahanka | Early Alignment | Kumar's Dental",
    description:
      "Gentle Phase 1 clear aligners for children in Yelahanka. Expand arches, guide erupting adult teeth, and prevent future extractions without metal wires.",
    url: `${SITE_URL}/treatments/invisalign-first`,
    images: [{ url: `${SITE_URL}/website-images/itero-invisalign-banner.webp`, alt: "Invisalign First for Kids in Yelahanka" }],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Invisalign First for Kids in Yelahanka | Early Alignment | Kumar's Dental",
    description:
      "Gentle Phase 1 clear aligners for children in Yelahanka. Expand arches and guide permanent teeth without metal wires.",
    images: [`${SITE_URL}/website-images/itero-invisalign-banner.webp`],
  },
};

const INVISALIGN_FIRST_WA_URL = whatsappBookingUrl(
  "Hi, I'd like an alignment check for my child"
);

const invisalignFirstFaqs = [
  {
    question: "What age is right for Invisalign First?",
    answer:
      "Children aged 6 to 10 years who have a mix of baby teeth and erupting permanent teeth are the ideal candidates. A clinical orthodontic evaluation by age 7 can identify narrow jaws, crowding, or crossbites early.",
  },
  {
    question: "Does my child need to wear aligners at school?",
    answer:
      "Yes. Aligners must be worn for 20 to 22 hours per day to guide growing dental arches predictably. Children keep them in during school hours, removing them only for lunchtime and snacks.",
  },
  {
    question: "Is Invisalign First painful for growing children?",
    answer:
      "Children typically feel mild pressure for the first 24 to 48 hours of wearing a new tray, which signifies gentle, controlled tooth movement. Because there are no sharp metal brackets or poking wires, cheek sores and emergency visits are virtually eliminated.",
  },
  {
    question: "How long does Phase 1 Invisalign First treatment take?",
    answer:
      "Phase 1 early interceptive treatment usually spans 6 to 18 months, depending on the child's jaw development and the degree of arch expansion required.",
  },
  {
    question: "Can my child play sports and musical instruments with aligners?",
    answer:
      "Yes. Because aligners are smooth, custom-molded, and removable, children can comfortably play wind instruments or wear standard sports mouthguards during contact athletics without wire injuries.",
  },
  {
    question: "How do kids clean their clear aligners?",
    answer:
      "Children simply brush their trays gently with lukewarm water and a soft toothbrush during morning and evening oral routines, keeping their teeth and aligners fresh and hygienic.",
  },
  {
    question: "Why choose Invisalign First over traditional metal expanders?",
    answer:
      "Traditional metal palatal expanders and wire braces can make chewing uncomfortable and trap food. Invisalign First simultaneously expands dental arches and straightens teeth with zero dietary restrictions and effortless brushing.",
  },
  {
    question: "Are appointments available on Sundays for school children?",
    answer:
      "Yes. Kumar's Microscopic Dental Care is open on Sundays from 10:00 AM to 9:00 PM on Attur Main Road, Yelahanka New Town, ensuring your child never misses school for orthodontic appointments.",
  },
];

const servedLocations = [
  { name: "Yelahanka", slug: "yelahanka" },
  { name: "Hebbal", slug: "hebbal" },
  { name: "Jakkur", slug: "jakkur" },
  { name: "Thanisandra", slug: "thanisandra" },
  { name: "Sahakara Nagar", slug: "sahakar-nagar" },
  { name: "Kogilu", slug: "kogilu" },
  { name: "Bagalur Road", slug: "bagalur" },
];

export default function InvisalignFirstPage() {
  const pediatricDoctor = getDoctor("prem")!;
  const prosthoDoctor = getDoctor("roshini")!;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Treatments", path: "/services" },
    { name: "Invisalign First for Kids", path: "/treatments/invisalign-first" },
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "MedicalClinic"],
        "@id": "https://kumarsdentistry.in/#clinic",
        name: "Kumar's Microscopic Dental Care",
        url: "https://kumarsdentistry.in/",
        logo: "https://kumarsdentistry.in/website-images/kd-logo.jpg",
        image: "https://kumarsdentistry.in/website-images/kd-logo.jpg",
        telephone: "+918197280019",
        email: "kumarsdentistry.in@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "No.12, 1st Floor, Attur Main Road, Attur Layout",
          addressLocality: "Yelahanka New Town, Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560064",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 13.1016255,
          longitude: 77.5669958,
        },
        hasMap: "https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "10:00",
            closes: "21:00",
          },
        ],
        areaServed: [
          "Yelahanka",
          "Yelahanka New Town",
          "Attur Layout",
          "Hebbal",
          "Jakkur",
          "Thanisandra",
          "Sahakara Nagar",
          "Kogilu",
          "Bagalur",
        ],
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${SITE_URL}/treatments/invisalign-first#webpage`,
        url: `${SITE_URL}/treatments/invisalign-first`,
        name: "Invisalign First for Kids in Yelahanka – Early Teeth Alignment",
        description:
          "Invisalign First early teeth alignment for children aged 6–10 in Yelahanka. Evaluated by Dr. Prem Kumar R & Dr. RV Roshini. iTero 3D digital scans.",
        author: { "@id": "https://kumarsdentistry.in/doctors/dr-prem-kumar#physician" },
        reviewedBy: { "@id": "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician" },
        lastReviewed: "2026-11-05",
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/treatments/invisalign-first#procedure`,
        name: "Phase 1 Pediatric Clear Aligner Therapy (Invisalign First)",
        procedureType: "https://schema.org/TherapeuticProcedure",
        bodyLocation: "Mouth / Mixed Dentition Teeth & Jaws",
        howPerformed:
          "High-resolution iTero 3D optical scan, mixed-dentition digital treatment planning, arch expansion, and sequential SmartTrack aligner wear.",
        performer: { "@id": "https://kumarsdentistry.in/doctors/dr-prem-kumar#physician" },
      },
      breadcrumbSchema(crumbs),
      faqSchema(invisalignFirstFaqs),
      doctorPhysicianSchema(pediatricDoctor),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={pageSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-sky-950 via-blue-900 to-indigo-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-blue-900/40">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-sky-500/20 border border-sky-400/30 rounded-full text-sky-200 text-xs font-semibold uppercase tracking-wider">
            Early Pediatric Orthodontics · Ages 6–10
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight">
            Invisalign First for Kids in Yelahanka – Early Teeth Alignment
          </h1>
          <p className="mt-3 text-lg text-sky-100 max-w-3xl leading-relaxed">
            Gentle, removable clear aligners engineered specifically for growing children with mixed dentition. Guided collaboratively by Pediatric Dentist Dr. Prem Kumar R (MDS) and Dr. RV Roshini (MDS). Open 7 days a week till 9 PM on Attur Main Road, Yelahanka New Town.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
            <span>Specialist Team: <strong>Dr. Prem Kumar R</strong> (MDS Paedodontics) &amp; <strong>Dr. RV Roshini</strong> (MDS)</span>
            <span>·</span>
            <span>Last reviewed by Dr. RV Roshini, MDS · November 5, 2026</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:+918197280019"
              className="px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-semibold text-white shadow-md transition"
            >
              Call +91 81972 80019
            </a>
            <a
              href={INVISALIGN_FIRST_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-teal-600 hover:bg-teal-500 font-semibold text-white shadow-md transition"
            >
              Book a Kids Alignment Check on WhatsApp
            </a>
            <Link
              href="/treatments/children-dentistry"
              className="px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold text-blue-200 border border-slate-700 transition"
            >
              Explore Pediatric Dentistry →
            </Link>
          </div>
        </div>
      </section>

      {/* AEO Quick Answer Box */}
      <section className="bg-sky-50/70 border-b border-sky-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="p-4 sm:p-5 bg-white rounded-xl border border-sky-200 shadow-xs">
            <p className="text-xs font-bold text-sky-800 uppercase tracking-wide mb-1">
              Quick Answer: Early Teeth Alignment for Kids in Yelahanka, North Bengaluru
            </p>
            <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
              Invisalign First at Kumar&apos;s Microscopic Dental Care in Yelahanka is an advanced Phase 1 clear aligner system designed for children aged 6 to 10 with mixed baby and adult teeth. It gently expands dental arches, corrects narrow jaws and crossbites, and creates room for incoming permanent teeth without painful metal brackets or choking impression trays. Evaluated with 3D iTero optical scans by pediatric dentist Dr. Prem Kumar R and prosthodontist Dr. RV Roshini, the clinic is open Monday through Sunday until 9:00 PM on Attur Main Road, Yelahanka New Town.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Facts Component */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <TreatmentQuickFacts
          treatmentName="Invisalign First (Phase 1 Early Orthodontics)"
          duration="Typically 6–18 months depending on arch growth and alignment needs"
          sessions="6-week routine progress reviews & new aligner tray delivery"
          anesthesia="Non-invasive procedure (zero needles or surgical anesthesia required)"
          recovery="Immediate normal routine; removable for meals, sports, and brushing"
          successRate="Predictable dental arch development guided by iTero 3D digital simulation"
          leadDoctor="Dr. Prem Kumar R (MDS Paedodontics) & Dr. RV Roshini (MDS)"
        />
      </div>

      {/* Call Me Back Form Section */}
      <section className="bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 border-y border-slate-200 my-8">
        <div className="max-w-4xl mx-auto">
          <QuickCallbackForm defaultChoice="For my child" />
        </div>
      </section>

      {/* Main Content */}
      <article className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Section: What is early Phase 1 alignment */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              What Is Early (Phase 1) Teeth Alignment?
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-4">
              Phase 1 early orthodontic treatment occurs while a child still has a combination of baby teeth and newly emerging adult teeth (usually between ages 6 and 10). Rather than waiting until all permanent teeth erupt in the teenage years, Phase 1 takes advantage of a growing child&apos;s natural jaw development to guide arch width and jaw relationship.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Invisalign First utilizes custom-molded medical-grade SmartTrack trays engineered specifically to expand dental arches, make room for erupting teeth, and correct crossbites or protruding front teeth—frequently preventing complex tooth extractions or jaw surgeries later in life.
            </p>
          </div>

          {/* Section: Signs your child may need it - Checklist */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Signs Your Child May Benefit from Invisalign First
            </h2>
            <p className="text-slate-600 text-sm mb-4">
              Parents should monitor for these common developmental signs during their child&apos;s primary school years:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg mt-0.5">☑</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Severe Early Crowding</h3>
                  <p className="text-slate-600 text-xs mt-1">Adult incisors erupting rotated or overlapping behind baby teeth due to lack of jaw space.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg mt-0.5">☑</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Crossbite or Asymmetric Bite</h3>
                  <p className="text-slate-600 text-xs mt-1">Upper teeth biting inside lower teeth, leading to uneven facial and jaw growth.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg mt-0.5">☑</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Narrow Dental Arches</h3>
                  <p className="text-slate-600 text-xs mt-1">High, constricted palate causing restricted tongue posture or mouth-breathing habits.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg mt-0.5">☑</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Persistent Thumb-Sucking Effects</h3>
                  <p className="text-slate-600 text-xs mt-1">Protruding front teeth (open bite) where front teeth do not meet when the back teeth chew.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg mt-0.5">☑</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Premature Baby Tooth Loss</h3>
                  <p className="text-slate-600 text-xs mt-1">Neighbors drifting into the empty space, blocking the permanent tooth below.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg mt-0.5">☑</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Speech or Chewing Difficulties</h3>
                  <p className="text-slate-600 text-xs mt-1">Difficulty biting apples or chewing normally due to teeth that do not meet evenly.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Best Age */}
          <div className="p-6 rounded-xl bg-blue-50/80 border border-blue-200">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              What Is the Best Age for an Evaluation?
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-3">
              Both the Indian Orthodontic Society and international pediatric dental academies recommend an initial orthodontic screening by <strong>age 7</strong>. At this stage, the first permanent molars and incisors have typically emerged, establishing the foundational back bite.
            </p>
            <p className="text-slate-700 text-sm leading-relaxed">
              Invisalign First is clinically designed for children between <strong>6 and 10 years old</strong>, though every child&apos;s jaw growth, tooth maturity, and behavioral readiness are assessed individually at Kumar&apos;s Microscopic Dental Care.
            </p>
          </div>

          {/* Section: Invisalign First vs Traditional Braces Table */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Invisalign First vs. Traditional Metal Braces &amp; Expanders
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-xs">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-100 text-slate-800 font-semibold">
                  <tr>
                    <th className="px-4 py-3 sm:px-6">Comparison Aspect</th>
                    <th className="px-4 py-3 sm:px-6">Invisalign First Clear Aligners</th>
                    <th className="px-4 py-3 sm:px-6">Traditional Metal Braces &amp; Wires</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Appearance</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Virtually invisible transparent trays; boosts child confidence at school.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Highly noticeable metal brackets and colorful elastomeric rings.</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Food Restrictions</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Zero restrictions—removable for eating nuts, popcorn, and apples.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Strictly no sticky sweets, hard snacks, or chewing directly on crisp foods.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Oral Hygiene &amp; Brushing</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Normal brushing and flossing; significantly lowers childhood cavity risk.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Requires specialized orthodontic brushes and threaders; food traps easily.</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Comfort &amp; Emergencies</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Smooth, contoured edges; no sharp metal to poke cheeks or break during sports.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Loose brackets or sharp wire ends frequently require emergency clinic visits.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Impression Experience</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Quick optical 3D iTero wand scan; zero gagging or chemical paste.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Often requires traditional alginate impression trays that cause gag reflexes.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: How it works at our clinic */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              How Invisalign First Works at Kumar&apos;s Microscopic Dental Care
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-2xl mb-2">🧸</div>
                <h3 className="font-bold text-slate-900 text-base mb-1">Kid-Friendly Pediatric Visit</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Led by MDS Pediatric Dentist <strong>Dr. Prem Kumar R</strong> using gentle behavior guidance so your child feels relaxed, engaged, and free of medical apprehension.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-2xl mb-2">📸</div>
                <h3 className="font-bold text-slate-900 text-base mb-1">Comfortable iTero® 3D Scan</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Our optical wand captures 6,000 frames per second, creating a 3D digital model of your child&apos;s teeth on screen without messy silicone impression putty.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-2xl mb-2">📐</div>
                <h3 className="font-bold text-slate-900 text-base mb-1">Precision Specialist Planning</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  <strong>Dr. RV Roshini</strong> and <strong>Dr. Prem Kumar R</strong> collaboratively program each aligner stage to gently expand arches and guide permanent tooth eruption.
                </p>
              </div>
            </div>
          </div>

          {/* Section: What parents ask */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Common Questions from Parents
            </h2>
            <div className="space-y-4">
              {invisalignFirstFaqs.map((faq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl p-5 bg-white">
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

          {/* Section: Fees Note */}
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Transparent Treatment Fees
            </h3>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Fees depend on the number of teeth and material and are explained in writing before you start. Monthly payment options available.
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Read our transparent pricing guide on <Link href="/cost/kids-dental-treatment-cost-yelahanka" className="text-blue-600 underline">kids dental treatment costs in Yelahanka</Link> for additional details on pediatric care.
            </p>
          </div>

          {/* Dedicated CTA Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-sky-950 via-blue-900 to-indigo-950 text-white border border-blue-800 text-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">
              Give Your Child a Confident, Healthy Smile
            </h3>
            <p className="text-blue-100 max-w-xl mx-auto text-sm sm:text-base mb-2 leading-relaxed">
              Schedule a comfortable 3D optical smile scan and orthodontic growth checkup at our Yelahanka New Town clinic.
            </p>
            <p className="text-amber-300 font-semibold text-sm sm:text-base mb-6">
              Your first consultation and iTero 3D scan are complimentary.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="tel:+918197280019"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-white shadow transition text-sm sm:text-base"
              >
                Call +91 81972 80019
              </a>
              <a
                href={INVISALIGN_FIRST_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 font-bold text-white shadow transition text-sm sm:text-base"
              >
                Book a Kids Alignment Check on WhatsApp
              </a>
            </div>
          </div>

          {/* Section: Areas We Serve */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">
              Areas We Serve in North Bengaluru
            </h3>
            <p className="text-slate-600 text-sm mb-3">
              Families visit our Attur Main Road clinic for pediatric orthodontics from across North Bengaluru neighborhoods:
            </p>
            <div className="flex flex-wrap gap-2">
              {servedLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700 rounded-lg text-xs sm:text-sm border border-slate-200 transition"
                >
                  Kids Alignment near {loc.name} →
                </Link>
              ))}
            </div>
          </div>

          {/* Review Byline Footer */}
          <div className="text-xs text-slate-400 border-t border-slate-100 pt-4 text-center">
            Last reviewed by Dr. RV Roshini, MDS &amp; Dr. Prem Kumar R, MDS · Attur Main Road, Yelahanka New Town, Bengaluru · November 5, 2026
          </div>

        </div>
      </article>
    </SiteShell>
  );
}

