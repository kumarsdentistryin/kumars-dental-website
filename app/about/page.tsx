import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import SubpageHeader from "@/components/SubpageHeader";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Kumar's Microscopic Dental Care Yelahanka",
  description:
    "Clinic philosophy, microscopic technology, and specialist doctors—Dr. Prem Kumar R (pediatric) and Dr. RV Roshini (crowns & prosthetics).",
  alternates: { canonical: `${SITE_URL}/about` },
};

const highlights = [
  {
    title: "Microscopic Precision",
    desc: "25x surgical magnification protocols for root canals, finding hidden canals, and conservative tooth preservation.",
  },
  {
    title: "Pediatric & Preventive Dentistry",
    desc: "Dr. Prem Kumar R (MDS Paedodontics) leads child dental care with gentle behavioral guidance and computerized painless anesthesia.",
  },
  {
    title: "Crowns, Implants & Prosthetics",
    desc: "Dr. RV Roshini (MDS Prosthodontics) leads monolithic zirconia crowns, digital 3D smile design, and permanent titanium implants.",
  },
  {
    title: "Patient Comfort First",
    desc: "Clear communication, anxiety-aware clinical care, open 7 days a week from 10 AM to 9 PM on Attur Main Road.",
  },
];

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <SiteShell>
      <SubpageHeader
        breadcrumbs={crumbs}
        tag="Our Philosophy &amp; Practice"
        title="Compassionate care. Microscopic precision."
        subtitle="We combine advanced microscopic optics with specialist dental care at Attur Main Road, Yelahanka New Town—dedicated to North Bengaluru families."
        metaLine="MDS Specialists · KSDC Reg. 47094 A & 33149 A · Open Monday–Sunday 10:00 AM – 9:00 PM"
      >
        <Link
          href="/appointments"
          className="bg-[#184E42] hover:bg-[#123C33] text-[#FAF9F5] font-semibold px-6 py-3 rounded-full text-sm transition shadow-xs"
        >
          Book an Appointment
        </Link>
        <Link
          href="/team"
          className="border border-[#184E42]/40 text-[#184E42] hover:bg-[#EEEEE3] font-semibold px-6 py-3 rounded-full text-sm transition"
        >
          Meet the Specialists
        </Link>
      </SubpageHeader>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F5]">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#123C33]">
                Bringing Hospital-Grade Precision to a Relaxed Neighborhood Clinic
              </h2>
              <p className="text-sm sm:text-base text-[#354A42] leading-relaxed">
                Founded with a commitment to evidence-based dental excellence, Kumar&apos;s Microscopic Dental Care eliminates the compromise between generic dental clinics and distant, crowded hospital setups. Our practice at No.12, Attur Main Road is equipped with stereoscopic surgical microscopes, computerized painless anesthesia delivery, and optical 3D intraoral scanning.
              </p>
              <p className="text-sm sm:text-base text-[#354A42] leading-relaxed">
                Led by university-trained specialists <strong>Dr. Prem Kumar R</strong> (MDS Pediatric &amp; Preventive Dentistry, KSDC Reg. 47094 A) and <strong>Dr. RV Roshini</strong> (MDS Prosthodontics, KSDC Reg. 33149 A), every clinical decision prioritizes long-term biological tooth preservation.
              </p>
            </div>
            <div className="md:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md border-4 border-[#FAF9F5] bg-[#EAE5D8]">
                <Image
                  src="/website-images/Frame_6945__1_.webp"
                  alt="Kumar's Microscopic Dental Care clinic interior Yelahanka"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 450px"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 pt-4">
            {highlights.map((h) => (
              <div key={h.title} className="bg-[#F3EFE6] rounded-3xl p-6 sm:p-8 border border-[#E5DFC9]">
                <h3 className="font-serif text-xl font-bold text-[#123C33] mb-2">{h.title}</h3>
                <p className="text-xs sm:text-sm text-[#5C6E66] leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-3xl bg-[#FAF9F5] border border-[#E5DFC9] text-xs sm:text-sm text-[#5C6E66] leading-relaxed">
            <p className="font-semibold text-[#123C33] mb-1">Clinic Verification &amp; Standards</p>
            <p>
              Kumar&apos;s Microscopic Dental Care strictly complies with Karnataka State Dental Council guidelines and biomedical waste segregation protocols. Transparent indicative pricing is explained in writing prior to any treatment. Payments are accepted via UPI, credit/debit cards, and cash.
            </p>
          </div>

        </div>
      </section>
    </SiteShell>
  );
}
