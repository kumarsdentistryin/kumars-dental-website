import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import SubpageHeader from "@/components/SubpageHeader";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { doctors } from "@/lib/doctors";
import { personSchema, physicianSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Dental Team | Dr. Prem Kumar R & Dr. RV Roshini | Attur Yelahanka",
  description:
    "Meet MDS specialists at Attur Main Road, Yelahanka New Town: Dr. Prem Kumar R (Pediatric & Microscopic RCT; formerly Associate Professor at Ramaiah) and Dr. RV Roshini (Crowns, Bridges, Implants, Smile Design).",
  alternates: { canonical: `${SITE_URL}/team` },
};

export default function TeamPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Team", path: "/team" },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={[
          ...doctors.map((d) => personSchema(d)),
          ...doctors.map((d) => physicianSchema(d)),
        ]}
      />

      <SubpageHeader
        breadcrumbs={crumbs}
        tag="Clinical Specialists"
        title="Our Dental Specialists"
        subtitle="Consult directly with university-trained MDS practitioners on Attur Main Road, Yelahanka New Town. Dedicated expertise for pediatric dentistry, microscopic endodontics, and prosthodontics."
        metaLine="Dr. Prem Kumar R (MDS Paedodontics, KSDC 47094 A) · Dr. RV Roshini (MDS Prosthodontics, KSDC 33149 A)"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
          {doctors.map((d) => (
            <article
              key={d.slug}
              className="bg-[#FAF9F5] rounded-3xl overflow-hidden border border-[#E5DFC9] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative w-full h-80 bg-[#EAE5D8]">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#123C33] mb-1">
                    {d.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#A15E39] mb-4">
                    {d.credentials}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C6E66] leading-relaxed mb-6 font-normal">
                    {d.authorityStatement}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5DFC9]/70 flex items-center justify-between">
                  <span className="text-xs text-[#28594A] font-medium">Verified Specialist</span>
                  <Link
                    href={d.path}
                    className="text-xs font-bold text-[#184E42] hover:text-[#123C33] inline-flex items-center gap-1 underline underline-offset-4"
                  >
                    <span>View qualifications &amp; bio</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
