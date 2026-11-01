import { SITE, SITE_URL } from "./site";
import { doctors, type Doctor, doctorAbsoluteUrl } from "./doctors";
import type { Treatment } from "./treatments";
import type { LocationPage } from "./locations";
import type { BlogPost } from "./blog/posts";

export type BreadcrumbItem = { name: string; path: string };

/**
 * Site-wide Clinic + WebSite Schema Graph (Standardized on every page)
 */
export function clinicGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "MedicalClinic"],
        "@id": "https://kumarsdentistry.in/#clinic",
        name: "Kumar's Microscopic Dental Care",
        url: "https://kumarsdentistry.in/",
        logo: "https://kumarsdentistry.in/website-images/kd-logo.jpg",
        image: "[[FILL: absolute URL of a real clinic exterior/reception photo]]",
        telephone: "+918197280019",
        email: "kumarsdentistry.in@gmail.com",
        priceRange: "[[FILL: e.g. ₹₹ — owner to confirm]]",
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
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "21:00",
          },
        ],
        paymentAccepted: "Cash, Credit Card, Debit Card, UPI",
        medicalSpecialty: ["Pediatric", "Dentistry"],
        areaServed: [
          "Yelahanka",
          "Yelahanka New Town",
          "Attur Layout",
          "Puttenahalli",
          "Kogilu",
          "Jakkur",
          "Allalasandra",
          "Vidyaranyapura",
          "Bagalur",
          "Thanisandra",
          "Hebbal",
          "Sahakar Nagar",
          "Singanayakanahalli",
          "RT Nagar",
          "New BEL Road",
        ],
        employee: [
          { "@id": "https://kumarsdentistry.in/doctors/dr-prem-kumar#physician" },
          { "@id": "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician" },
        ],
        sameAs: [
          "https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8",
          "https://www.practo.com/bangalore/clinic/kumar-s-microscopic-dental-care-yelahanka-new-town",
          "[[FILL: Instagram URL or delete]]",
          "[[FILL: Facebook URL or delete]]",
          "[[FILL: Justdial URL or delete]]",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://kumarsdentistry.in/#website",
        url: "https://kumarsdentistry.in/",
        name: "Kumar's Microscopic Dental Care",
        publisher: { "@id": "https://kumarsdentistry.in/#clinic" },
        inLanguage: "en-IN",
      },
    ],
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

/**
 * Doctor/Physician Schema strictly conforming to Part B guidelines:
 * Dr. Prem Kumar: single canonical @id https://kumarsdentistry.in/doctors/dr-prem-kumar#physician with sameAs drpremkumar.in
 */
export function doctorPhysicianSchema(doctor: Doctor) {
  if (doctor.id === "prem") {
    return {
      "@type": "Physician",
      "@id": "https://kumarsdentistry.in/doctors/dr-prem-kumar#physician",
      name: "Dr. Prem Kumar R",
      url: "https://kumarsdentistry.in/doctors/dr-prem-kumar",
      image: "https://kumarsdentistry.in/website-images/dr-prem-kumar.webp",
      medicalSpecialty: "Pediatric",
      jobTitle: "MDS Pediatric & Preventive Dentist",
      worksFor: { "@id": "https://kumarsdentistry.in/#clinic" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Rajiv Gandhi University of Health Sciences" },
        { "@type": "CollegeOrUniversity", name: "Ramaiah University of Applied Sciences" },
      ],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "BDS" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MDS Paedodontics and Preventive Dentistry" },
      ],
      identifier: { "@type": "PropertyValue", propertyID: "KSDC Registration", value: "47094 A" },
      knowsAbout: ["Pediatric dentistry", "Microscopic root canal treatment", "Pulpectomy"],
      sameAs: [
        "https://drpremkumar.in/",
        "https://www.practo.com/bangalore/doctor/prem-kumar-r-dentist",
      ],
    };
  }

  // Dr. RV Roshini
  return {
    "@type": "Physician",
    "@id": "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician",
    name: "Dr. RV Roshini",
    url: "https://kumarsdentistry.in/doctors/dr-rv-roshini",
    image: "https://kumarsdentistry.in/website-images/dr-roshini.webp",
    jobTitle: "MDS Prosthodontist",
    worksFor: { "@id": "https://kumarsdentistry.in/#clinic" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "[[FILL: BDS university]]" },
      { "@type": "CollegeOrUniversity", name: "[[FILL: MDS university]]" },
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MDS Prosthodontics" },
    ],
    identifier: { "@type": "PropertyValue", propertyID: "KSDC Registration", value: "33149 A" },
    knowsAbout: ["Dental implants", "Zirconia crowns", "Bridges", "Dentures", "Smile design", "Clear aligners"],
    sameAs: ["[[FILL: Practo profile URL or delete]]"],
  };
}

export const physicianSchema = doctorPhysicianSchema;

export function personSchema(doctor: Doctor) {
  return doctorPhysicianSchema(doctor);
}

/**
 * Treatment Page Full Schema Graph (MedicalWebPage + MedicalProcedure + Service + BreadcrumbList + FAQPage)
 */
export function treatmentPageSchema(treatment: Treatment, doctor: Doctor, crumbs: BreadcrumbItem[]) {
  const pageUrl = `${SITE_URL}/treatments/${treatment.slug}`;
  const doctorPhysicianId = doctor.id === "prem"
    ? "https://kumarsdentistry.in/doctors/dr-prem-kumar#physician"
    : "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${treatment.name} in Yelahanka, Bengaluru`,
        about: { "@id": `${pageUrl}#procedure` },
        author: { "@id": doctorPhysicianId },
        reviewedBy: { "@id": doctorPhysicianId },
        lastReviewed: treatment.lastUpdated || "[[FILL: YYYY-MM-DD]]",
        publisher: { "@id": "https://kumarsdentistry.in/#clinic" },
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${pageUrl}#procedure`,
        name: treatment.name,
        procedureType: "https://schema.org/TherapeuticProcedure",
        bodyLocation: "Tooth",
        howPerformed: treatment.process.slice(0, 3).join(". "),
        availableService: { "@id": "https://kumarsdentistry.in/#clinic" },
      },
      {
        "@type": "Service",
        serviceType: treatment.name,
        provider: { "@id": "https://kumarsdentistry.in/#clinic" },
        areaServed: "Yelahanka, Bengaluru",
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "[[FILL: starting price or delete offers]]",
        },
      },
      breadcrumbSchema(crumbs),
      faqSchema(treatment.faqs),
      doctorPhysicianSchema(doctor),
    ],
  };
}

export function medicalProcedureSchema(treatment: Treatment, doctor: Doctor) {
  return {
    "@type": "MedicalProcedure",
    name: treatment.name,
    description: treatment.overview,
    url: `${SITE_URL}/treatments/${treatment.slug}`,
    procedureType: treatment.category,
    provider: { "@id": "https://kumarsdentistry.in/#clinic" },
    performer: {
      "@type": "Physician",
      name: doctor.name,
      url: doctorAbsoluteUrl(doctor),
    },
  };
}

export function locationDentistSchema(location: LocationPage) {
  return {
    "@type": "WebPage",
    name: `Dentist near ${location.name}, Bengaluru | Pediatric & Microscopic Dental Care`,
    url: `${SITE_URL}/locations/${location.slug}`,
    about: { "@id": "https://kumarsdentistry.in/#clinic" },
    spatialCoverage: {
      "@type": "Place",
      name: `${location.name}, Bengaluru`,
    },
  };
}

export function articleSchema(post: BlogPost, doctorAuthor?: Doctor) {
  const authorId = post.authorId === "roshini"
    ? "https://kumarsdentistry.in/doctors/dr-rv-roshini#physician"
    : "https://kumarsdentistry.in/doctors/dr-prem-kumar#physician";

  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.datePublished,
    dateModified: post.dateModified || post.datePublished,
    lastReviewed: post.dateModified || post.datePublished,
    author: {
      "@type": "Physician",
      "@id": authorId,
      name: post.authorName,
      url: authorId.replace("#physician", ""),
    },
    reviewedBy: {
      "@type": "Physician",
      "@id": authorId,
      name: post.reviewerName,
      url: authorId.replace("#physician", ""),
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://kumarsdentistry.in/#clinic",
      name: "Kumar's Microscopic Dental Care",
      logo: {
        "@type": "ImageObject",
        url: "https://kumarsdentistry.in/website-images/kd-logo.jpg",
      },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: post.image ? `${SITE_URL}${post.image}` : `${SITE_URL}${SITE.logo}`,
  };
}

export function jsonLdScript(data: object | object[]) {
  const payload = Array.isArray(data) ? data : [data];
  return JSON.stringify(payload.length === 1 ? payload[0] : payload);
}
