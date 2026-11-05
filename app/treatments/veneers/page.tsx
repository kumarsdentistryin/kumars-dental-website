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
import { locations } from "@/lib/locations";
import { breadcrumbSchema, faqSchema, doctorPhysicianSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Veneers in Yelahanka | Porcelain & Composite Veneers | Kumar's Dental",
  description:
    "Porcelain & composite dental veneers in Yelahanka by Dr. RV Roshini (MDS). iTero 3D smile preview, natural aesthetics. Open till 9 PM all 7 days.",
  alternates: { canonical: `${SITE_URL}/treatments/veneers` },
  openGraph: {
    title: "Veneers in Yelahanka | Porcelain & Composite Veneers | Kumar's Dental",
    description:
      "Transform your smile with custom porcelain and composite veneers in Yelahanka by MDS Prosthodontist Dr. RV Roshini. iTero 3D digital simulation.",
    url: `${SITE_URL}/treatments/veneers`,
    images: [{ url: `${SITE_URL}/website-images/smile-makeover.webp`, alt: "Veneers in Yelahanka Smile Design" }],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veneers in Yelahanka | Porcelain & Composite Veneers | Kumar's Dental",
    description:
      "Transform your smile with custom porcelain and composite veneers in Yelahanka by MDS Prosthodontist Dr. RV Roshini. iTero 3D digital simulation.",
    images: [`${SITE_URL}/website-images/smile-makeover.webp`],
  },
};

const VENEERS_WA_URL = whatsappBookingUrl(
  "Hi, I'd like to book a veneers / smile design consultation"
);

const veneersFaqs = [
  {
    question: "How long do veneers last?",
    answer:
      "Custom porcelain and ceramic veneers typically last 10 to 15 years or longer with proper oral hygiene and regular dental checkups, while direct composite veneers generally last 4 to 7 years before needing repolishing or minor touch-ups.",
  },
  {
    question: "Do veneers damage natural teeth?",
    answer:
      "No. Modern veneer procedures are micro-conservative, requiring only 0.3 mm to 0.5 mm of superficial enamel preparation within the outermost layer. Some composite bonding cases require no enamel trimming at all.",
  },
  {
    question: "Porcelain or composite – which is better for me?",
    answer:
      "Porcelain offers superior stain resistance, lifelike optical translucency, and greater durability for multi-tooth smile makeovers. Composite veneers are completed in a single visit and are budget-friendly, making them ideal for minor chips or single-tooth corrections.",
  },
  {
    question: "How many visits are needed for porcelain veneers?",
    answer:
      "Porcelain veneers typically require two to three appointments: first for clinical smile assessment and iTero 3D optical scanning, second for micro-preparation and temporaries, and third for precision bonding and bite evaluation.",
  },
  {
    question: "Can I get veneers on a Sunday appointment in Yelahanka?",
    answer:
      "Yes. Kumar's Microscopic Dental Care is open on Sundays from 10:00 AM to 9:00 PM, allowing you to attend consultations, digital scans, and fitting appointments without taking time off work.",
  },
  {
    question: "Can veneers fix crooked or gapped teeth without braces?",
    answer:
      "Veneers can mask minor front tooth spacing, slight rotations, and size discrepancies. However, moderate to severe orthodontic crowding or bite misalignments are better treated first with Invisalign or clear aligners.",
  },
  {
    question: "Will porcelain veneers stain from coffee, tea, or turmeric?",
    answer:
      "No. Glazed dental porcelain is non-porous and highly resistant to stains from coffee, red wine, tea, and everyday Indian spices, retaining its color and luster over the years.",
  },
  {
    question: "What is the consultation and scan process in Yelahanka?",
    answer:
      "Your journey begins with a clinical facial aesthetic evaluation by MDS Prosthodontist Dr. RV Roshini, followed by a high-resolution iTero 3D digital intraoral scan to simulate your planned smile chairside.",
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

export default function VeneersPage() {
  const doctor = getDoctor("roshini")!;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Treatments", path: "/services" },
    { name: "Veneers", path: "/treatments/veneers" },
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
        "@id": `${SITE_URL}/treatments/veneers#webpage`,
        url: `${SITE_URL}/treatments/veneers`,
        name: "Veneers in Yelahanka – Smile Design by an MDS Prosthodontist",
        description:
          "Porcelain & composite dental veneers in Yelahanka by Dr. RV Roshini (MDS Prosthodontist). iTero 3D smile preview, natural aesthetics. Open till 9 PM all 7 days.",
        author: { "@id": "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician" },
        reviewedBy: { "@id": "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician" },
        lastReviewed: "2026-11-05",
        isPartOf: { "@id": "https://kumarsdentistry.in/#website" },
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/treatments/veneers#procedure`,
        name: "Dental Veneers and Smile Design",
        procedureType: "https://schema.org/TherapeuticProcedure",
        bodyLocation: "Front Teeth",
        howPerformed:
          "High-precision 3D intraoral optical scanning, micro-conservative enamel preparation, and bonding of custom-crafted porcelain or composite shells.",
        performer: { "@id": "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician" },
      },
      breadcrumbSchema(crumbs),
      faqSchema(veneersFaqs),
      doctorPhysicianSchema(doctor),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={pageSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-blue-900/40">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <div className="inline-block mt-4 px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-200 text-xs font-semibold uppercase tracking-wider">
            Cosmetic Dentistry &amp; Smile Design · Yelahanka
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight">
            Veneers in Yelahanka – Smile Design by an MDS Prosthodontist
          </h1>
          <p className="mt-3 text-lg text-blue-100 max-w-3xl leading-relaxed">
            Custom porcelain and composite veneers designed by Dr. RV Roshini (MDS Prosthodontist) with iTero® 3D digital smile simulation. Conveniently located on Attur Main Road, Yelahanka New Town. Open 10 AM to 9 PM, all 7 days.
          </p>

          {/* Quick Doctor Byline */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
            <span>Clinical Lead: <strong>Dr. RV Roshini</strong> (MDS Prosthodontics, KSDC Reg. 33149 A)</span>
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
              href={VENEERS_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-teal-600 hover:bg-teal-500 font-semibold text-white shadow-md transition"
            >
              Book an iTero Smile Scan on WhatsApp
            </a>
            <Link
              href="/treatments/smile-designing"
              className="px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold text-blue-200 border border-slate-700 transition"
            >
              View Full Smile Makeovers →
            </Link>
          </div>
        </div>
      </section>

      {/* AEO Quick Answer Box */}
      <section className="bg-blue-50/70 border-b border-blue-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="p-4 sm:p-5 bg-white rounded-xl border border-blue-200 shadow-xs">
            <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1">
              Quick Answer: Dental Veneers in Yelahanka, North Bengaluru
            </p>
            <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
              Dental veneers in Yelahanka at Kumar&apos;s Microscopic Dental Care are ultra-thin, custom-crafted ceramic or composite shells bonded to the front of teeth to fix deep stains, chips, gaps, and uneven wear. Planned with 3D iTero intraoral optical scans and executed by university-trained MDS Prosthodontist Dr. RV Roshini, treatment takes 1 to 3 comfortable visits. The clinic is open Monday through Sunday from 10:00 AM to 9:00 PM on Attur Main Road, Yelahanka New Town.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Facts Component */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <TreatmentQuickFacts
          treatmentName="Dental Veneers & Smile Design"
          duration="1–3 visits (Composite: 1 visit; Porcelain: 2–3 visits)"
          sessions="1 to 3 visits"
          anesthesia="Painless computerized local anesthesia or minimal anesthesia"
          recovery="Immediate normal routine; avoid biting hard objects on front teeth"
          successRate="Over 95% 10-year aesthetic survival rate for porcelain veneers"
          leadDoctor="Dr. RV Roshini (MDS Prosthodontist, KSDC Reg. 33149 A)"
        />
      </div>

      {/* Call Me Back Form Section */}
      <section className="bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 border-y border-slate-200 my-8">
        <div className="max-w-4xl mx-auto">
          <QuickCallbackForm defaultChoice="For me" />
        </div>
      </section>

      {/* Main Content */}
      <article className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Section: What are veneers */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              What Are Dental Veneers?
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-4">
              Dental veneers are slender, bespoke shells made of medical-grade porcelain or composite resin that are precisely bonded to the facial surface of front teeth. They are engineered to replicate the natural light reflection, hue variations, and delicate incisal translucency of healthy tooth enamel while correcting long-standing aesthetic imperfections.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Whether you are addressing stubborn fluorosis discoloration, closing persistent midline spaces, or restoring edges chipped by wear, veneers provide a harmonious, durable transformation tailored to your unique facial proportions and lip line.
            </p>
          </div>

          {/* Section: Porcelain vs Composite Table */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Porcelain vs. Composite Veneers: Direct Comparison
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-xs">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-100 text-slate-800 font-semibold">
                  <tr>
                    <th className="px-4 py-3 sm:px-6">Feature</th>
                    <th className="px-4 py-3 sm:px-6">Porcelain / E.max Veneers</th>
                    <th className="px-4 py-3 sm:px-6">Direct Composite Veneers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Aesthetic Look</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Exceptional lifelike translucency; mimics natural enamel light refraction.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Attractive natural finish; slightly less optical depth than glazed ceramic.</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Durability &amp; Longevity</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">10 to 15+ years; virtually stain-proof against tea, coffee, and spices.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">4 to 7 years; may require routine polishing to maintain gloss.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Sessions Required</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">2 to 3 appointments (includes digital 3D scan and custom lab crafting).</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Usually completed in a single chairside clinical sitting.</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="px-4 py-3.5 sm:px-6 font-medium text-slate-900">Reversibility</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Irreversible due to minimal (0.3–0.5 mm) enamel micro-contouring.</td>
                    <td className="px-4 py-3.5 sm:px-6 text-slate-700">Often reversible or repairable directly chairside if chipped.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Who is suitable / not suitable */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Who Is Suitable (and Not Suitable) for Dental Veneers?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-emerald-200 rounded-xl bg-emerald-50/50">
                <h3 className="font-bold text-emerald-950 text-base mb-3 flex items-center gap-2">
                  <span className="text-emerald-600 font-extrabold text-lg">✓</span>
                  Ideal Candidates
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>• Deep intrinsic staining (fluorosis or tetracycline) unresponsive to whitening</li>
                  <li>• Chipped, cracked, or unevenly worn incisal edges</li>
                  <li>• Gaps (diastemas) between front teeth</li>
                  <li>• Slightly rotated, irregularly shaped, or undersized lateral teeth</li>
                  <li>• Healthy underlying enamel with good periodontal gum support</li>
                </ul>
              </div>

              <div className="p-5 border border-amber-200 rounded-xl bg-amber-50/50">
                <h3 className="font-bold text-amber-950 text-base mb-3 flex items-center gap-2">
                  <span className="text-amber-600 font-extrabold text-lg">⚠</span>
                  When Alternative Treatments Are Recommended
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>• Severe night-time teeth grinding (bruxism) without a protective nightguard</li>
                  <li>• Severe orthodontic bite misalignment (best aligned first with <Link href="/treatments/invisible-aligners" className="text-blue-700 underline font-medium">Invisalign aligners</Link>)</li>
                  <li>• Teeth with large existing restorations or extensive decay (better served by <Link href="/treatments/crowns" className="text-blue-700 underline font-medium">Zirconia crowns</Link>)</li>
                  <li>• Active untreated gum disease or inadequate remaining enamel</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section: Step-by-step process */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Step-by-Step Veneer Journey at Our Clinic
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">1</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Comprehensive Consultation</h3>
                  <p className="text-slate-600 text-sm mt-1">Dr. RV Roshini assesses your smile goals, facial symmetry, and oral health to determine if porcelain or composite veneers match your clinical needs.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">2</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">iTero® 3D Intraoral Scan</h3>
                  <p className="text-slate-600 text-sm mt-1">We capture a comfortable, optical digital scan of your dental arches—eliminating choking impression trays and messy pastes.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">3</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Digital Smile Preview</h3>
                  <p className="text-slate-600 text-sm mt-1">Review your simulated before-and-after smile transformation chairside. You approve tooth proportions, contour, and shading before any work begins.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">4</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Micro-Conservative Preparation &amp; Temporaries</h3>
                  <p className="text-slate-600 text-sm mt-1">A fraction of a millimeter of enamel is conditioned under magnification. Aesthetic temporary veneers protect your teeth while master ceramists fabricate your porcelain shells.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">5</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Precision Fitting &amp; Bonding</h3>
                  <p className="text-slate-600 text-sm mt-1">Each custom veneer is tried in, evaluated for margins and bite harmony, and permanently bonded using light-cured adhesive resin cement.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">6</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Aftercare &amp; Routine Reviews</h3>
                  <p className="text-slate-600 text-sm mt-1">We provide guidance on cleaning, bite checks, and recommend a custom nightguard if clenching is detected during sleep.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Longevity & Care Tips */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              How Long Veneers Last &amp; Care Tips
            </h2>
            <p className="text-slate-700 text-base leading-relaxed mb-4">
              With diligent maintenance, porcelain veneers provide durable, radiant aesthetics for 10 to 15 years or more. To preserve their luster and structural integrity:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
              <li className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <strong>Gentle Brushing:</strong> Use a soft-bristled toothbrush and non-abrasive fluoride toothpaste.
              </li>
              <li className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <strong>Avoid Abnormal Forces:</strong> Never chew ice, bite fingernails, or tear open plastic packages with front teeth.
              </li>
              <li className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <strong>Protect from Grinding:</strong> Wear a custom protective nightguard if you tend to clench at night.
              </li>
              <li className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <strong>Biannual Cleanings:</strong> Schedule professional hygiene checkups every 6 months to maintain healthy margins.
              </li>
            </ul>
          </div>

          {/* Section: Meet Dr. RV Roshini */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 to-slate-900 text-white shadow-md">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-3 border-amber-300 shrink-0">
                <Image
                  src="/website-images/dr-roshini.webp"
                  alt="Dr. RV Roshini MDS Prosthodontist Yelahanka"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  Meet Dr. RV Roshini
                </h3>
                <p className="text-amber-300 font-semibold text-sm mb-2">
                  MDS Prosthodontics &amp; Implantology · KSDC Reg. No. 33149 A
                </p>
                <p className="text-slate-200 text-sm leading-relaxed">
                  Dr. RV Roshini is an experienced prosthodontist specializing in aesthetic smile design, monolithic ceramic restorations, and dental implants. With advanced training in occlusal dynamics and digital 3D planning, she ensures every veneer enhances facial aesthetics while preserving natural masticatory function.
                </p>
                <div className="mt-3">
                  <Link
                    href="/doctors/dr-rv-roshini"
                    className="text-xs text-amber-300 font-bold hover:underline"
                  >
                    View Dr. RV Roshini&apos;s Full Profile &amp; Qualifications →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Real Cases Placeholder Grid */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Smile Transformations
            </h2>
            <p className="text-xs text-slate-500 italic mb-4">
              * Results vary from person to person. Clinical photographs displayed only with patient informed consent.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-6 border border-dashed border-slate-300 rounded-xl bg-slate-50 text-center flex flex-col justify-center items-center h-48">
                <div className="text-3xl mb-2">✨</div>
                <p className="font-semibold text-slate-800 text-sm">Diastema Closure Case</p>
                <p className="text-xs text-slate-500 mt-1">Midline gap correction with 4 ultra-thin porcelain veneers</p>
              </div>
              <div className="p-6 border border-dashed border-slate-300 rounded-xl bg-slate-50 text-center flex flex-col justify-center items-center h-48">
                <div className="text-3xl mb-2">💎</div>
                <p className="font-semibold text-slate-800 text-sm">Fluorosis Masking Case</p>
                <p className="text-xs text-slate-500 mt-1">Deep brown intrinsic stain correction with E.max ceramic shells</p>
              </div>
              <div className="p-6 border border-dashed border-slate-300 rounded-xl bg-slate-50 text-center flex flex-col justify-center items-center h-48">
                <div className="text-3xl mb-2">🎯</div>
                <p className="font-semibold text-slate-800 text-sm">Chipped Edge Restoration</p>
                <p className="text-xs text-slate-500 mt-1">Anterior composite bonding completed in a single comfortable visit</p>
              </div>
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
              Explore our detailed guide to <Link href="/cost/zirconia-crown-cost-yelahanka" className="text-blue-600 underline">crown &amp; restoration factors in Yelahanka</Link> for additional details on ceramic materials.
            </p>
          </div>

          {/* Dedicated CTA Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white border border-blue-800 text-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">
              Ready to Design Your New Smile?
            </h3>
            <p className="text-blue-100 max-w-xl mx-auto text-sm sm:text-base mb-2 leading-relaxed">
              Experience comfortable digital dentistry with our chairside 3D iTero optical scanner.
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
                href={VENEERS_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 font-bold text-white shadow transition text-sm sm:text-base"
              >
                Book an iTero Smile Scan on WhatsApp
              </a>
            </div>
          </div>

          {/* Section: FAQs */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions About Veneers in Yelahanka
            </h2>
            <div className="space-y-4">
              {veneersFaqs.map((faq, idx) => (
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

          {/* Section: Areas We Serve */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">
              Areas We Serve in North Bengaluru
            </h3>
            <p className="text-slate-600 text-sm mb-3">
              Patients visit Kumar&apos;s Microscopic Dental Care on Attur Main Road from across North Bengaluru:
            </p>
            <div className="flex flex-wrap gap-2">
              {servedLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700 rounded-lg text-xs sm:text-sm border border-slate-200 transition"
                >
                  Veneers near {loc.name} →
                </Link>
              ))}
            </div>
          </div>

          {/* Review Byline Footer */}
          <div className="text-xs text-slate-400 border-t border-slate-100 pt-4 text-center">
            Last reviewed by Dr. RV Roshini, MDS (Prosthodontics) · Attur Main Road, Yelahanka New Town, Bengaluru · November 5, 2026
          </div>

        </div>
      </article>
    </SiteShell>
  );
}

