import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import SubpageHeader from "@/components/SubpageHeader";
import { SITE, SITE_URL } from "@/lib/site";
import { treatments } from "@/lib/treatments";
import { getDoctor } from "@/lib/doctors";

export const metadata: Metadata = {
  title: "Specialist Dental Services in Yelahanka | Kumar's Microscopic Dental Care",
  description:
    "Explore specialist dental services in Yelahanka New Town: microscopic root canals, kids dentistry, dental implants, Invisalign, zirconia crowns & smile design.",
  alternates: { canonical: `${SITE_URL}/services` },
};

export default function ServicesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  return (
    <SiteShell>
      <SubpageHeader
        breadcrumbs={crumbs}
        tag="Specialized Clinical Disciplines"
        title="Dental Treatments &amp; Procedures"
        subtitle="Specialist-led pediatric dentistry, microscope-assisted endodontics, prosthodontics, and 3D digital smile transformations on Attur Main Road, Yelahanka New Town."
        metaLine="Led by Dr. Prem Kumar R (MDS Paedodontics) & Dr. RV Roshini (MDS Prosthodontics) · Open Monday–Sunday 10 AM to 9 PM"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {treatments.map((t) => {
            const doctor = getDoctor(t.leadDoctor);
            return (
              <Link
                key={t.slug}
                href={`/treatments/${t.slug}`}
                className="group bg-[#FAF9F5] rounded-3xl overflow-hidden border border-[#E5DFC9] hover:border-[#184E42]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-48 bg-[#EEEEE3] overflow-hidden">
                    <Image
                      src={t.image}
                      alt={t.shortName}
                      fill
                      className="object-cover group-hover:scale-103 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 360px"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#A15E39]">
                      {t.category}
                    </span>
                    <h2 className="font-serif text-xl font-bold text-[#123C33] mt-1 mb-2 group-hover:text-[#184E42] transition">
                      {t.shortName}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5C6E66] line-clamp-2 leading-relaxed mb-4">
                      {t.heroSubtitle}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#E5DFC9]/70 flex items-center justify-between text-xs">
                  <span className="text-[#28594A] font-medium">Led by {doctor.name}</span>
                  <span className="font-bold text-[#184E42] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    <span>Learn more</span>
                    <span>→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </SiteShell>
  );
}
