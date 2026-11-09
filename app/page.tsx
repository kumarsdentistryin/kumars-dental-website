import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import LiveReviewMarquee from "@/components/LiveReviewMarquee";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import DiwaliHighlightBox from "@/components/DiwaliHighlightBox";
import { SITE, SITE_URL, whatsappBookingUrl } from "@/lib/site";
import { treatments } from "@/lib/treatments";
import { doctors } from "@/lib/doctors";
import { locations } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Specialist Dental Clinic in Bangalore | Kumar's Microscopic Dental Care | Yelahanka",
  description:
    "Specialist dental clinic in Bangalore (Attur Main Road / Yelahanka New Town). Dr. Prem Kumar R (KSDC 47094 A) for pediatric dentistry & painless microscopic RCT; Dr. RV Roshini for dental implants, crowns & smile design. Call +91 81972 80019.",
  alternates: { canonical: SITE_URL },
};

const flagshipSlugs = [
  "microscopic-dentistry",
  "children-dentistry",
  "invisible-aligners",
  "itero-3d-scanner",
  "dental-implants",
  "crowns",
];

export default function Home() {
  const flagshipTreatments = flagshipSlugs
    .map((s) => treatments.find((t) => t.slug === s))
    .filter(Boolean);

  return (
    <SiteShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: SITE.name,
          description:
            "Specialist dental clinic on Attur Main Road, Yelahanka New Town—pediatric dentistry, microscopic RCT, crowns, and implants.",
          url: SITE_URL,
          dateModified: "2026-11-05",
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#FAF9F5] pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E5DFC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Trust Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EEEEE3] border border-[#E5DFC9] text-xs font-medium text-[#28594A]">
                <span className="w-2 h-2 rounded-full bg-[#28594A] animate-pulse"></span>
                <span>Attur Main Road, Yelahanka New Town · Open 7 Days (10 AM – 9 PM)</span>
              </div>

              {/* Main Editorial Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#123C33] tracking-tight leading-[1.12]">
                A gentle touch. <br className="hidden sm:inline" />
                <span className="italic font-normal text-[#28594A]">Microscopic precision.</span>
              </h1>

              {/* Refined Subtitle */}
              <p className="text-base sm:text-lg text-[#354A42] leading-relaxed max-w-2xl font-normal">
                University-trained specialists bringing 25x surgical magnification, painless computerized anesthesia, and 3D digital smile scanning to North Bengaluru families.
              </p>

              {/* Dual Specialists Card */}
              <div className="p-4 rounded-2xl bg-[#F3EFE6] border border-[#E5DFC9] grid sm:grid-cols-2 gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#E5DFC9] bg-white shrink-0">
                    <Image
                      src="/website-images/dr-prem-kumar.webp"
                      alt="Dr. Prem Kumar R MDS Pediatric Dentist"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="leading-tight">
                    <Link href="/doctors/dr-prem-kumar" className="font-semibold text-sm text-[#123C33] hover:underline">
                      Dr. Prem Kumar R
                    </Link>
                    <p className="text-xs text-[#627069]">MDS Pediatric Dentistry · RCT Specialist</p>
                    <p className="text-[10px] text-[#28594A] font-medium">KSDC Reg. 47094 A</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#E5DFC9] bg-white shrink-0">
                    <Image
                      src="/website-images/dr-roshini.webp"
                      alt="Dr. RV Roshini MDS Prosthodontist"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="leading-tight">
                    <Link href="/doctors/dr-rv-roshini" className="font-semibold text-sm text-[#123C33] hover:underline">
                      Dr. RV Roshini
                    </Link>
                    <p className="text-xs text-[#627069]">MDS Prosthodontist · Smile Design</p>
                    <p className="text-[10px] text-[#28594A] font-medium">KSDC Reg. 33149 A</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 pb-1">
                <DiwaliHighlightBox />
              </div>

              {/* Primary Call-to-Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/appointments"
                  className="bg-[#184E42] hover:bg-[#123C33] text-[#FAF9F5] font-semibold px-7 py-3.5 rounded-full transition-all shadow-sm hover:shadow-md text-sm sm:text-base text-center"
                >
                  Book an Appointment
                </Link>
                <a
                  href={whatsappBookingUrl("Hi Kumar's Microscopic Dental Care, I would like to book a dental consultation.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FAF9F5] hover:bg-[#EEEEE3] text-[#184E42] border border-[#184E42]/30 font-semibold px-6 py-3.5 rounded-full transition text-sm sm:text-base"
                >
                  <span>Chat on WhatsApp</span>
                  <span className="text-emerald-700 font-bold">↗</span>
                </a>
                <a
                  href={`tel:${SITE.phones.primaryTel}`}
                  className="text-xs sm:text-sm font-semibold text-[#5C6E66] hover:text-[#184E42] transition underline underline-offset-4"
                >
                  Call +91 81972 80019
                </a>
              </div>

              {/* Key Clinical Features */}
              <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#5C6E66]">
                <span className="flex items-center gap-1.5">
                  <span className="text-[#184E42] font-bold">✓</span> 25x Carl Zeiss Surgical Magnification
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#184E42] font-bold">✓</span> Painless Computerized Anesthesia
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#184E42] font-bold">✓</span> iTero® 3D Digital Impressions
                </span>
              </div>

            </div>

            {/* Right Image / Clinic Presentation */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Main Hero Photo Container with soft rounded border */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[5/4] rounded-3xl overflow-hidden shadow-xl border-4 border-[#FAF9F5] bg-[#EAE5D8]">
                  <Image
                    src="/website-images/Frame_6945__1_.webp"
                    alt="Kumar's Microscopic Dental Care Clinic in Yelahanka New Town"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                  />
                </div>

                {/* Floating Microscopic Feature Badge */}
                <div className="absolute -bottom-5 -left-4 sm:left-4 bg-[#FAF9F5]/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-[#E5DFC9] max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#28594A]/10 text-[#28594A] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                      25x
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#123C33]">Surgical Microscopy</p>
                      <p className="text-[11px] text-[#627069]">Hidden canals spotted · Natural tooth preserved</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Clean Quick Call-Back Strip */}
      <section className="bg-[#F3EFE6] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E5DFC9]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#123C33]">
              Need a quick consultation?
            </h2>
            <p className="text-sm text-[#5C6E66] mt-1">
              Leave your details below and our clinic reception will call you back within 10 minutes.
            </p>
          </div>
          <QuickCallbackForm defaultChoice="For me" />
        </div>
      </section>

      {/* Flagship Specialist Care Bento Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#A15E39] mb-2">
                Specialized Disciplines
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#123C33] tracking-tight">
                Care planned for your comfort
              </h2>
            </div>
            <Link
              href="/services"
              className="mt-4 md:mt-0 text-sm font-semibold text-[#184E42] hover:text-[#123C33] inline-flex items-center gap-1.5 transition underline underline-offset-4"
            >
              <span>Explore all treatments</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flagshipTreatments.map((t) =>
              t ? (
                <div
                  key={t.slug}
                  className="group bg-[#FAF9F5] rounded-3xl p-6 border border-[#E5DFC9] hover:border-[#184E42]/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative w-full h-48 mb-5 rounded-2xl overflow-hidden bg-[#EEEEE3]">
                      <Image
                        src={t.image}
                        alt={t.shortName}
                        fill
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#A15E39]">
                      {t.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#123C33] mt-1 mb-2">
                      {t.shortName}
                    </h3>
                    <p className="text-[#5C6E66] text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                      {t.heroSubtitle}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E5DFC9]/70 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#28594A]">
                      {t.leadDoctor === "prem" ? "Dr. Prem Kumar (MDS)" : "Dr. RV Roshini (MDS)"}
                    </span>
                    <Link
                      href={`/treatments/${t.slug}`}
                      className="text-xs font-bold text-[#184E42] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1"
                    >
                      <span>Details</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ) : null
            )}
          </div>

        </div>
      </section>

      {/* iTero 3D Scanner & Invisalign Spotlight */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#184E42] text-[#FAF9F5]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#FAF9F5]/10 border border-[#FAF9F5]/20 text-[#FAF9F5] px-3.5 py-1 rounded-full text-xs font-medium">
              <span>iTero® 3D Intraoral Optical Technology</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              See your new smile <br className="hidden sm:inline" />
              <span className="italic font-normal opacity-90">in under 5 minutes.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#FAF9F5]/85 leading-relaxed font-normal">
              No sticky impression pastes. No choking or gag reflexes. Our in-house iTero® 3D optical scanner captures 6,000 frames per second, projecting an instant before-and-after simulation of your aligned smile on screen.
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 rounded-2xl bg-[#FAF9F5]/5 border border-[#FAF9F5]/10">
                <p className="font-serif text-base font-bold text-[#FAF9F5] mb-1">Instant Simulation</p>
                <p className="text-xs text-[#FAF9F5]/75">Watch planned tooth movement chairside before starting.</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F5]/5 border border-[#FAF9F5]/10">
                <p className="font-serif text-base font-bold text-[#FAF9F5] mb-1">SmartTrack Aligner Trays</p>
                <p className="text-xs text-[#FAF9F5]/75">Virtually unnoticeable clear trays for effortless wear &amp; brushing.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={whatsappBookingUrl("Hi Kumar's Microscopic Dental Care, I'd like to book a 3D iTero Scan and Invisalign consultation.")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FAF9F5] hover:bg-white text-[#184E42] font-semibold px-6 py-3 rounded-full text-sm transition shadow-sm"
              >
                Book 3D Scan on WhatsApp →
              </a>
              <Link
                href="/treatments/invisible-aligners"
                className="border border-[#FAF9F5]/30 hover:bg-[#FAF9F5]/10 text-[#FAF9F5] font-medium px-5 py-3 rounded-full text-sm transition"
              >
                Invisalign for Adults
              </Link>
              <Link
                href="/treatments/invisalign-first"
                className="border border-[#FAF9F5]/30 hover:bg-[#FAF9F5]/10 text-[#FAF9F5] font-medium px-5 py-3 rounded-full text-sm transition"
              >
                Invisalign for Kids
              </Link>
              <Link
                href="/treatments/veneers"
                className="border border-[#FAF9F5]/30 hover:bg-[#FAF9F5]/10 text-[#FAF9F5] font-medium px-5 py-3 rounded-full text-sm transition"
              >
                Smile Design &amp; Veneers
              </Link>
            </div>
            <p className="text-xs text-[#FAF9F5]/70 italic">
              * Your first consultation and iTero 3D scan are complimentary.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FAF9F5]/20 bg-[#123C33]">
              <Image
                src="/website-images/itero-invisalign-banner.webp"
                alt="iTero 3D Scanner & Invisalign Consultation in Yelahanka"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Auto-scrolling Patient Review Marquee */}
      <section className="bg-[#FAF9F5] py-12 border-b border-[#E5DFC9]">
        <div className="text-center mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#A15E39]">
            Google Verified Experiences
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#123C33] mt-1">
            Stories from Yelahanka Families
          </h2>
        </div>
        <LiveReviewMarquee />
      </section>

      {/* Meet the Doctors Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A15E39] mb-2">
              Clinical Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#123C33] tracking-tight">
              Expert hands. Compassionate listeners.
            </h2>
            <p className="text-sm text-[#5C6E66] mt-2">
              Every procedure at Kumar&apos;s Microscopic Dental Care is personally evaluated and administered by university-trained MDS dental specialists.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {doctors.map((d) => (
              <div
                key={d.slug}
                className="bg-[#FAF9F5] rounded-3xl overflow-hidden border border-[#E5DFC9] shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="relative w-full h-80 bg-[#EAE5D8]">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 450px"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-bold text-[#123C33]">
                    {d.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#A15E39] mb-3">
                    {d.credentials}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C6E66] leading-relaxed mb-6 font-normal">
                    {d.authorityStatement}
                  </p>
                  <Link
                    href={d.path}
                    className="text-xs font-bold text-[#184E42] hover:text-[#123C33] inline-flex items-center gap-1.5 underline underline-offset-4"
                  >
                    <span>View full doctor qualifications &amp; credentials</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhood Local SEO Grid */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF9F5] border-t border-[#E5DFC9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A15E39]">
              North Bengaluru Care
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#123C33] mt-1.5">
              Serving our community across Yelahanka
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6E66] mt-1.5">
              Patients visit our Attur Main Road clinic from residential and IT communities throughout North Bengaluru.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="bg-[#FAF9F5] p-4 rounded-2xl border border-[#E5DFC9] hover:border-[#184E42]/40 hover:bg-[#F3EFE6] transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-[#123C33] text-sm group-hover:text-[#184E42] transition">
                      {loc.name}
                    </span>
                    <span className="text-[#A15E39] text-xs">→</span>
                  </div>
                  <p className="text-[11px] text-[#627069] line-clamp-2 leading-relaxed">
                    {loc.headline}
                  </p>
                </div>
                <span className="text-[10px] font-medium text-[#28594A] mt-2 block">
                  Pediatric &amp; RCT Centre
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Directions Section */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6] border-t border-[#E5DFC9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#123C33]">
              Visit Kumar&apos;s Microscopic Dental Care
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6E66] mt-1.5">
              No.12, 1st Floor, Attur Main Road, Attur Layout, Yelahanka New Town, Bengaluru 560064 · Open 7 days (10 AM – 9 PM)
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-sm border border-[#E5DFC9]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.008398418086!2d77.56442087599026!3d13.101625487225722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.10!3m3!1m2!1s0x3bae190013b5bf0b%3A0x7d022ff77dfa8ba8!2sKumar&#39;s%20Microscopic%20Dental%20Care!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map - Kumar's Microscopic Dental Care Clinic in Yelahanka New Town"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Final Warm Appointment Band */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F5] text-center border-t border-[#E5DFC9]">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#123C33] tracking-tight">
            Ready to care for your smile?
          </h2>
          <p className="text-sm text-[#5C6E66] leading-relaxed">
            Reach out via WhatsApp or phone — our team responds promptly to schedule a relaxed, unhurried appointment.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/appointments"
              className="bg-[#184E42] hover:bg-[#123C33] text-[#FAF9F5] font-semibold py-3 px-8 rounded-full transition shadow-xs text-sm sm:text-base"
            >
              Book an Appointment
            </Link>
            <a
              href={whatsappBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#184E42]/40 text-[#184E42] hover:bg-[#EEEEE3] font-semibold py-3 px-8 rounded-full transition text-sm sm:text-base"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </SiteShell>
  );
}
