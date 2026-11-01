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

      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-slate-800 to-blue-900 text-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm uppercase tracking-wide opacity-80 mb-2">
            {treatment.category}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{treatment.name} in Yelahanka</h1>
          {treatment.answerFirst && (
            <p className="text-base sm:text-lg opacity-95 max-w-3xl leading-relaxed mb-4 bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/15">
              {treatment.answerFirst}
            </p>
          )}
          <p className="text-base opacity-90 max-w-3xl">{treatment.heroSubtitle}</p>
          <div className="my-8">
            <QuickCallbackForm defaultChoice="For me" />
          </div>
          <p className="mt-4 text-sm opacity-80">
            Led by{" "}
            <Link href={doctor.path} className="underline font-semibold">
              {doctor.name}
            </Link>{" "}
            · {doctor.credentials}
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-[1fr_280px] gap-10">
        <article>
          <Breadcrumbs items={crumbs} />
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] max-h-[460px] mb-8 rounded-2xl overflow-hidden bg-slate-900/5 border border-slate-200/90 shadow-md">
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
