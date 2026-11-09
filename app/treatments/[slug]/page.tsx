import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { SITE, SITE_URL, whatsappBookingUrl } from "@/lib/site";
import { getDoctor } from "@/lib/doctors";
import {
  getTreatment,
  getAllTreatmentSlugs,
  getRelatedTreatments,
} from "@/lib/treatments";
import { getGuidesForTreatment } from "@/lib/guides";
import { locations } from "@/lib/locations";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import DiwaliHighlightBox from "@/components/DiwaliHighlightBox";
import TreatmentQuickFacts from "@/components/TreatmentQuickFacts";
import {
  breadcrumbSchema,
  faqSchema,
  medicalProcedureSchema,
  physicianSchema,
} from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllTreatmentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) return { title: "Treatment Not Found" };
  const url = `${SITE_URL}/treatments/${treatment.slug}`;
  return {
    title: treatment.metaTitle,
    description: treatment.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: treatment.metaTitle,
      description: treatment.metaDescription,
      url,
      images: [{ url: `${SITE_URL}${treatment.image}`, alt: treatment.name }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: treatment.metaTitle,
      description: treatment.metaDescription,
      images: [`${SITE_URL}${treatment.image}`],
    },
  };
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) notFound();

  const doctor = getDoctor(treatment.leadDoctor);
  const related = getRelatedTreatments(treatment);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: treatment.shortName, path: `/treatments/${treatment.slug}` },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          faqSchema(treatment.faqs),
          medicalProcedureSchema(treatment, doctor),
          physicianSchema(doctor),
        ]}
      />

      <section className="bg-[#F3EFE6] border-b border-[#E5DFC9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="inline-block px-3 py-1 rounded-full bg-[#EAE5D8] text-xs font-semibold uppercase tracking-wider text-[#A15E39] mb-3">
            {treatment.category} · Yelahanka
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123C33] tracking-tight leading-[1.18] mb-4">
            {treatment.name} in Yelahanka
          </h1>
          {treatment.answerFirst && (
            <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-[#E5DFC9] shadow-xs max-w-3xl mb-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#28594A] mb-1">Direct Answer</p>
              <p className="text-sm sm:text-base text-[#354A42] leading-relaxed">
                {treatment.answerFirst}
              </p>
            </div>
          )}
          <p className="text-base text-[#5C6E66] max-w-3xl leading-relaxed mb-6">{treatment.heroSubtitle}</p>
          <div className="my-6">
            <QuickCallbackForm defaultChoice={treatment.leadDoctor === "prem" ? "For my child" : "For me"} />
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#5C6E66]">
            Led by{" "}
            <Link href={doctor.path} className="underline font-semibold text-[#184E42]">
              {doctor.name}
            </Link>{" "}
            · {doctor.credentials} · Open 10 AM – 9 PM All 7 Days
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-[1fr_280px] gap-10">
        <article>
          <Breadcrumbs items={crumbs} />
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] max-h-[460px] mb-8 rounded-2xl overflow-hidden bg-[#EAE5D8]/5 border border-slate-200/90 shadow-md">
            <Image
              src={treatment.image}
              alt={treatment.name}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 750px"
              priority
            />
          </div>

          <TreatmentQuickFacts treatment={treatment} doctor={doctor} />

          <Section title="What is it?">
            <p className="text-gray-700 leading-relaxed">{treatment.overview}</p>
          </Section>

          {/* Dedicated Invisalign sections if slug is invisible-aligners */}
          {treatment.slug === "invisible-aligners" && (
            <>
              {/* TODO: Confirm with clinic owner whether Kumar's Microscopic Dental Care holds official Invisalign® Certified Provider tier badge */}
              <div className="my-6 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex items-center gap-3">
                <span className="text-2xl">✨</span>
                <div>
                  <p className="text-xs uppercase font-bold tracking-wider text-blue-700">Technology &amp; Certification</p>
                  <p className="text-sm font-semibold text-slate-900">Advanced Digital Orthodontics with iTero® 3D Intraoral Optical Scanning</p>
                </div>
              </div>

              <Section title="Invisalign in Yelahanka">
                <p className="text-gray-700 leading-relaxed mb-3">
                  At Kumar&apos;s Microscopic Dental Care on Attur Main Road, Yelahanka New Town, Invisalign® clear aligners offer a modern, virtually undetectable method to straighten teeth and correct bite misalignments. Guided by MDS specialists Dr. RV Roshini and Dr. Prem Kumar R, adult and adolescent patients achieve healthy alignment without the discomfort of metallic brackets, broken wires, or restricted diets.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Looking for early orthodontic interceptive care for young children aged 6 to 10? Explore our dedicated <Link href="/treatments/invisalign-first" className="text-blue-700 font-semibold underline">Invisalign First for Kids in Yelahanka</Link> program. For patients seeking aesthetic color or contour enhancements alongside alignment, see our <Link href="/treatments/veneers" className="text-blue-700 font-semibold underline">Smile Design &amp; Veneers</Link> care.
                </p>
              </Section>

              <Section title="Invisalign Cost in Bangalore – what decides it">
                <p className="text-gray-700 leading-relaxed mb-3">
                  The overall fee for Invisalign and clear aligner therapy in Bangalore varies significantly depending on customized anatomical factors rather than a one-size-fits-all rate. Key clinical criteria include:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                  <li><strong>Complexity of Malocclusion:</strong> Mild anterior spacing or minor relapse requires fewer aligner trays (Express / Lite packages) compared to severe crowding, deep overbites, or crossbites requiring Comprehensive systems.</li>
                  <li><strong>Number of Aligner Stages &amp; Trays:</strong> Treatment duration ranging from 6 to 18+ months directly determines the number of precision SmartTrack trays manufactured.</li>
                  <li><strong>Specialist Attachments &amp; Elastics:</strong> Complex tooth movements require small tooth-colored composite SmartForce attachments or inter-arch elastics programmed into your digital plan.</li>
                  <li><strong>Refinement Trays &amp; Retainers:</strong> Comprehensive plans often include built-in refinement stages and final Vivera retention sets to permanently secure your final smile.</li>
                </ul>
                <p className="text-sm text-gray-600 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                  Fees depend on your specific alignment requirements and are explained in full writing during your consultation. Transparent monthly installment options are available. Explore our detailed <Link href="/cost/invisalign-cost-yelahanka" className="text-blue-700 underline font-medium">Invisalign Cost in Yelahanka Guide</Link>.
                </p>
              </Section>

              <Section title="See your smile in 5 minutes with iTero">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Say goodbye to messy alginate impression pastes and gag reflexes. With our in-house <strong>iTero® 3D Intraoral Optical Scanner</strong>, we take a painless 3D digital scan of your mouth in under 5 minutes.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The built-in Outcome Simulator immediately generates a 3D digital before-and-after simulation on screen—letting you see how your teeth will move and how your finished smile will look before you commit to treatment.
                </p>
                <div className="mt-4 p-4 rounded-xl bg-blue-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-sm">Experience Your 3D Smile Preview</p>
                    <p className="text-xs text-blue-200">Your first consultation and iTero 3D scan are complimentary.</p>
                  </div>
                  <a
                    href="https://wa.me/918197280019?text=Hi%2C%20I%27d%20like%20to%20book%20an%20Invisalign%20and%20iTero%20scan%20consultation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-lg transition shrink-0"
                  >
                    Book Scan on WhatsApp →
                  </a>
                </div>
              </Section>
            </>
          )}

          {/* Dedicated Smile Designing section */}
          {treatment.slug === "smile-designing" && (
            <Section title="Smile Makeover in North Bengaluru">
              <p className="text-gray-700 leading-relaxed mb-3">
                A customized smile makeover at Kumar&apos;s Microscopic Dental Care harmonizes the shape, shade, proportions, and alignment of your teeth with your individual facial features and gum architecture. Directed by MDS Prosthodontist Dr. RV Roshini, treatments combine 3D digital scanning, optical photography, and minimally invasive aesthetics.
              </p>
              <p className="text-gray-700 leading-relaxed mb-3">
                Depending on your aesthetic goals, your comprehensive smile makeover may incorporate:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li><Link href="/treatments/veneers" className="text-blue-700 font-semibold underline">Porcelain &amp; Composite Veneers</Link> for closing gaps, masking deep intrinsic stains, and correcting chipped enamel.</li>
                <li><Link href="/treatments/invisible-aligners" className="text-blue-700 font-semibold underline">Invisalign &amp; Clear Aligners</Link> to straighten crowded teeth or correct bite balance discreetly.</li>
                <li><Link href="/treatments/invisalign-first" className="text-blue-700 font-semibold underline">Invisalign First for Children</Link> for early arch development and interceptive smile design.</li>
                <li><Link href="/treatments/crowns" className="text-blue-700 font-semibold underline">Metal-Free Monolithic Zirconia Crowns</Link> for structural restoration of fractured posterior teeth.</li>
              </ul>
              <p className="text-sm text-gray-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                Your first consultation and iTero 3D scan are complimentary. Open all 7 days from 10:00 AM to 9:00 PM on Attur Main Road, Yelahanka New Town.
              </p>
            </Section>
          )}

          <Section title="Who needs it?">
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {treatment.whoNeedsIt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title="Symptoms">
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {treatment.symptoms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title="Causes">
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {treatment.causes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title="Benefits">
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {treatment.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title="Risks & considerations">
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {treatment.risks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title="Treatment process">
            <ol className="list-decimal pl-6 space-y-2 text-gray-700">
              {treatment.process.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Section>

          <Section title="Recovery">
            <p className="text-gray-700 leading-relaxed">{treatment.recovery}</p>
          </Section>

          <Section title="Duration">
            <p className="text-gray-700 leading-relaxed">{treatment.duration}</p>
          </Section>

          <Section title="Cost (Bangalore indicative)">
            <p className="text-gray-700 leading-relaxed">{treatment.costRange}</p>
            <p className="text-sm text-gray-500 mt-2">{SITE.costDisclaimer}</p>
          </Section>

          <Section title="Success & outcomes">
            <p className="text-gray-700 leading-relaxed">{treatment.successRate}</p>
          </Section>

          <Section title="Frequently asked questions">
            <div className="space-y-4">
              {treatment.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="border border-gray-200 rounded-lg p-4 group"
                >
                  <summary className="font-semibold text-gray-900 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-gray-700 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Section>

          {related.length > 0 && (
            <Section title="Related treatments">
              <ul className="flex flex-wrap gap-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/treatments/${r.slug}`}
                      className="inline-block border border-gray-300 hover:border-red-600 text-gray-800 hover:text-red-700 px-4 py-2 rounded-lg text-sm font-medium"
                    >
                      {r.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Related Clinical Patient Guides */}
          {(() => {
            const guides = getGuidesForTreatment(treatment.slug);
            return guides.length > 0 ? (
              <Section title="Related patient guides">
                <div className="grid sm:grid-cols-2 gap-3">
                  {guides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      className="border border-blue-100 bg-blue-50/50 hover:border-blue-500 rounded-xl p-4 transition block"
                    >
                      <span className="text-xs uppercase font-bold text-blue-700 block mb-1">
                        Guide
                      </span>
                      <p className="font-semibold text-gray-900 text-sm mb-1.5">{g.title}</p>
                      <span className="text-xs text-red-700 font-medium">Read guide →</span>
                    </Link>
                  ))}
                </div>
              </Section>
            ) : null;
          })()}

          {/* Location Links */}
          <Section title="Serving North Bengaluru areas">
            <p className="text-sm text-gray-600 mb-3">
              Patients visit our Attur Main Road clinic in Yelahanka New Town from across North Bengaluru:
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {locations.slice(0, 3).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-block border border-gray-300 hover:border-red-600 bg-white text-gray-700 hover:text-red-700 px-3.5 py-1.5 rounded-lg text-xs font-medium"
                  >
                    Dentist near {loc.name} →
                  </Link>
                </li>
              ))}
            </ul>
          </Section>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 my-8 text-xs text-gray-700">
            <p className="font-semibold text-gray-900 mb-1">
              Written by Dr. Prem Kumar R &amp; Dr. RV Roshini &middot; Medically reviewed by {doctor.name} &middot; Updated {treatment.lastUpdated || "2026-11-01"}
            </p>
            <p className="text-gray-500">
              {doctor.medicalReviewerLine} Last updated {treatment.lastUpdated}. Educational
            references include publicly available guidance from organisations such as the
            Indian Dental Association (IDA) and American Dental Association (ADA) patient
            education materials—adapted for general understanding, not as case-specific advice.
            </p>
          </div>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 self-start">
          <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
            <div className="relative w-full h-40 mb-4 rounded overflow-hidden bg-white">
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 280px"
                loading="lazy"
              />
            </div>
            <h3 className="font-bold text-lg text-red-700">{doctor.name}</h3>
            <p className="text-sm text-gray-700 mb-2">{doctor.credentials}</p>
            <p className="text-sm text-gray-600 mb-4">{doctor.authorityStatement}</p>
            <Link
              href={doctor.path}
              className="text-sm font-semibold text-red-700 hover:underline"
            >
              View full profile →
            </Link>
          </div>
          <div className="border border-red-200 rounded-lg p-5 bg-red-50 space-y-3">
            <p className="font-bold text-gray-900">Book this treatment</p>
            <Link
              href="/appointments"
              className="block text-center bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg"
            >
              Book appointment
            </Link>
            <a
              href={whatsappBookingUrl(
                `Hi, I'd like to enquire about ${treatment.shortName}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
            >
              WhatsApp clinic
            </a>
            <a
              href={`tel:${SITE.phones.primaryTel}`}
              className="block text-center border-2 border-red-600 text-red-700 font-semibold py-3 rounded-lg"
            >
              Call {SITE.phones.primary}
            </a>
          </div>
          <div className="text-sm text-gray-600">
            <p className="font-semibold text-gray-900 mb-1">Clinic hours</p>
            <p>
              Mon–Sat: 10:00 AM – 9:00 PM<br />
              Sunday: 10:00 AM – 9:00 PM
            </p>
          </div>
        </aside>
      </div>
    </SiteShell>
  );
}
