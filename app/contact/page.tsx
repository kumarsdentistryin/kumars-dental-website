import Link from "next/link";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import SubpageHeader from "@/components/SubpageHeader";
import { ContactActions, ContactPhones } from "@/components/ContactConversionCtAs";
import { SITE, SITE_URL } from "@/lib/site";
import { locations } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Contact | Kumar's Microscopic Dental Care Yelahanka",
  description:
    "Contact Kumar's Dental in Yelahanka: phones +91 81972 80019, hours Mon–Sun 10 AM–9 PM, address on Attur Main Road, WhatsApp booking.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <SiteShell>
      <SubpageHeader
        breadcrumbs={crumbs}
        tag="Clinic Location &amp; Inquiries"
        title="We are here to help your smile"
        subtitle="Conveniently located on Attur Main Road, Yelahanka New Town. Schedule routine visits, emergency triage, or consultation with our MDS specialists."
        metaLine="Open Monday through Sunday · 10:00 AM – 9:00 PM (All 7 Days)"
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F5]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Primary Details */}
            <div className="md:col-span-2 space-y-6 bg-[#F3EFE6] p-6 sm:p-8 rounded-3xl border border-[#E5DFC9]">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#123C33] mb-1">Clinic Address</h2>
                <p className="text-[#354A42] text-sm leading-relaxed">{SITE.address.street}</p>
                <p className="text-[#354A42] text-sm">
                  {SITE.address.locality}, {SITE.address.city} - {SITE.address.postalCode}
                </p>
                <p className="text-xs text-[#5C6E66] mt-1">Landmark: Opposite convenience market corridor, 1st Floor</p>
              </div>

              <div className="pt-2 border-t border-[#E5DFC9]">
                <h2 className="font-serif text-lg font-bold text-[#123C33] mb-2">Phone Lines</h2>
                <ContactPhones />
              </div>

              <div className="pt-2 border-t border-[#E5DFC9]">
                <h2 className="font-serif text-lg font-bold text-[#123C33] mb-1">Email</h2>
                <a className="text-[#184E42] font-semibold text-sm hover:underline" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </div>

              <div className="pt-2 border-t border-[#E5DFC9]">
                <h2 className="font-serif text-lg font-bold text-[#123C33] mb-1">Clinic Working Hours</h2>
                <div className="space-y-1 text-sm text-[#354A42]">
                  <p>Monday – Saturday: 10:00 AM – 9:00 PM</p>
                  <p>Sunday: 10:00 AM – 9:00 PM (Open all 7 days)</p>
                </div>
              </div>

              <div className="pt-2">
                <ContactActions />
              </div>
            </div>

            {/* Quick Info Sidebar */}
            <div className="bg-[#FAF9F5] rounded-3xl border border-[#E5DFC9] p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#123C33] mb-3">Areas We Serve</h3>
                <ul className="space-y-1.5 text-xs text-[#354A42] mb-6 max-h-56 overflow-y-auto pr-2">
                  {locations.map((l) => (
                    <li key={l.slug}>
                      <Link href={`/locations/${l.slug}`} className="hover:text-[#184E42] hover:underline">
                        Dentist near {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                <h3 className="font-serif text-lg font-bold text-[#123C33] mb-2">Emergency?</h3>
                <p className="text-xs text-[#5C6E66] mb-3 leading-relaxed">
                  Severe toothache or dental injury? Call our primary triage line directly. View{" "}
                  <Link href="/emergency-dentist-yelahanka" className="text-[#184E42] font-semibold underline">
                    emergency protocols
                  </Link>.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5DFC9] text-xs text-[#5C6E66]">
                <p className="font-semibold text-[#123C33] mb-1">Accepted Payments</p>
                <p>UPI (GPay, PhonePe), Cards (Debit/Credit), NetBanking, Cash</p>
              </div>
            </div>

          </div>

          {/* Embedded Google Map */}
          <div className="mt-12 rounded-3xl overflow-hidden shadow-xs border border-[#E5DFC9] bg-[#FAF9F5]">
            <div className="bg-[#123C33] text-[#FAF9F5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-serif font-bold text-base text-[#FAF9F5]">Visit Our Clinic in Yelahanka New Town</h3>
                <p className="text-xs text-[#FAF9F5]/75">
                  No.12, 1st Floor, Attur Main Road, Attur Layout, Yelahanka New Town, Bengaluru 560064
                </p>
              </div>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs bg-[#FAF9F5] hover:bg-white text-[#184E42] font-semibold px-4 py-2 rounded-full transition shadow-xs shrink-0"
              >
                <span>Open in Google Maps</span>
                <span>↗</span>
              </a>
            </div>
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
    </SiteShell>
  );
}
