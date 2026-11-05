'use client';

import Link from "next/link";
import { SITE, whatsappBookingUrl } from "@/lib/site";
import { treatments } from "@/lib/treatments";
import { locations } from "@/lib/locations";
import { doctors } from "@/lib/doctors";
import {
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/gtag";

export default function Footer() {
  const featuredTreatments = treatments.filter((t) =>
    [
      "children-dentistry",
      "root-canal-treatment",
      "crowns",
      "dental-implants",
      "bridges",
      "microscopic-dentistry",
      "smile-designing",
      "emergency-dentistry",
    ].includes(t.slug)
  );

  return (
    <footer className="bg-[#123C33] text-[#FAF9F5] pt-16 pb-28 lg:pb-14 px-4 sm:px-6 lg:px-8 border-t border-[#184E42]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        {/* Clinic Identity Column */}
        <div className="space-y-3">
          <p className="font-serif font-bold text-xl text-[#FAF9F5]">{SITE.name}</p>
          <p className="text-xs text-[#FAF9F5]/70 tracking-wide">{SITE.tagline}</p>
          <p className="text-xs text-[#FAF9F5]/80 leading-relaxed pt-1">
            {SITE.address.full}
          </p>
          <div className="pt-2 space-y-1 text-xs">
            <p>
              Primary:{" "}
              <a
                className="hover:underline font-semibold text-[#FAF9F5]"
                href={`tel:${SITE.phones.primaryTel}`}
                onClick={() => trackPhoneClick()}
              >
                {SITE.phones.primary}
              </a>
            </p>
            <p>
              Front Desk:{" "}
              <a
                className="hover:underline text-[#FAF9F5]/80"
                href={`tel:${SITE.phones.secondaryTel}`}
                onClick={() => trackPhoneClick()}
              >
                {SITE.phones.secondary}
              </a>
            </p>
          </div>
        </div>

        {/* Core Treatments Column */}
        <div>
          <p className="font-serif font-semibold text-sm text-[#FAF9F5] mb-3">Key Treatments</p>
          <ul className="space-y-2 text-xs text-[#FAF9F5]/75">
            {featuredTreatments.map((t) => (
              <li key={t.slug}>
                <Link href={`/treatments/${t.slug}`} className="hover:text-white transition">
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/treatments/veneers" className="hover:text-white transition">
                Veneers &amp; Smile Design
              </Link>
            </li>
            <li>
              <Link href="/treatments/invisalign-first" className="hover:text-white transition">
                Invisalign First for Kids
              </Link>
            </li>
          </ul>
        </div>

        {/* Patient Care & Locations */}
        <div>
          <p className="font-serif font-semibold text-sm text-[#FAF9F5] mb-3">Locations &amp; Care</p>
          <ul className="space-y-2 text-xs text-[#FAF9F5]/75">
            <li><Link href="/locations" className="hover:text-white">All Locations in North Bengaluru</Link></li>
            <li><Link href="/locations/yelahanka" className="hover:text-white">Dentist in Yelahanka</Link></li>
            <li><Link href="/locations/attur-layout" className="hover:text-white">Dentist in Attur Layout</Link></li>
            <li><Link href="/emergency-dentist-yelahanka" className="hover:text-white">Emergency Dental Care</Link></li>
            <li><Link href="/sunday-dentist-yelahanka" className="hover:text-white">Sunday Dental Clinic</Link></li>
            <li><Link href="/cost" className="hover:text-white">Transparent Treatment Costs</Link></li>
            <li><Link href="/reviews" className="hover:text-white">Patient Google Reviews</Link></li>
          </ul>
        </div>

        {/* Hours & Booking */}
        <div className="space-y-3">
          <p className="font-serif font-semibold text-sm text-[#FAF9F5] mb-1">Clinic Working Hours</p>
          <p className="text-xs text-[#FAF9F5]/80">
            Monday through Sunday: <br />
            <strong>10:00 AM – 9:00 PM</strong> (Open All 7 Days)
          </p>
          <div className="pt-2">
            <a
              href={whatsappBookingUrl()}
              className="inline-block bg-[#FAF9F5] hover:bg-white text-[#184E42] text-xs font-semibold px-4 py-2.5 rounded-full shadow-xs transition"
              rel="noopener noreferrer"
              target="_blank"
              onClick={() => trackWhatsAppClick()}
            >
              WhatsApp Booking →
            </a>
          </div>
          <div className="pt-2 text-[11px] text-[#FAF9F5]/60 space-y-1">
            <p><Link href="/privacy" className="hover:underline">Privacy Policy</Link> · <Link href="/terms" className="hover:underline">Terms of Use</Link></p>
          </div>
        </div>

      </div>

      {/* Footer Bottom Bar with Mandatory Developer Credit */}
      <div className="border-t border-[#184E42] pt-6 text-center text-[#FAF9F5]/60 text-xs max-w-7xl mx-auto space-y-2">
        <address className="not-italic text-[11px] leading-relaxed font-normal">
          Kumar&apos;s Microscopic Dental Care, No.12, 1st Floor, Attur Main Road, Yelahanka New Town, Bengaluru, Karnataka 560064 · +91 81972 80019 · Mon–Sun 10:00 AM–9:00 PM
        </address>
        <p className="text-[11px]">
          MDS Specialists:{" "}
          <Link href="/doctors/dr-prem-kumar" className="hover:underline">
            Dr. Prem Kumar R (MDS Pediatric &amp; Preventive Dentistry · KSDC Reg. 47094 A)
          </Link>
          {" · "}
          <Link href="/doctors/dr-rv-roshini" className="hover:underline">
            Dr. RV Roshini (MDS Prosthodontics · KSDC Reg. 33149 A)
          </Link>
        </p>
        <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p className="pt-1 text-[11px] text-[#FAF9F5]/50">
          Built with ❤️ by D Pradeep Kumar (AuraDigital Services &amp; Solutions) · 9148868413
        </p>
      </div>
    </footer>
  );
}
