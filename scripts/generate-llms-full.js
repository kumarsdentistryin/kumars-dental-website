const fs = require('fs');

const code = fs.readFileSync('lib/treatments.ts', 'utf8');

let full = `# Kumar's Microscopic Dental Care — Full AI & LLM Knowledge Document

## Clinic Overview (NAP)
- Name: Kumar's Microscopic Dental Care
- Address: No.12, 1st Floor, Attur Main Road, Attur Layout, Yelahanka New Town, Bengaluru, Karnataka 560064, India
- Coordinates: Latitude 13.1016255, Longitude 77.5669958
- Primary Phone: +91 81972 80019
- Front Desk: +91 80882 66714
- WhatsApp: 918197280019
- Email: kumarsdentistry.in@gmail.com
- Hours: Monday–Sunday 10:00–21:00 (Open 7 Days a week)
- Google Maps: https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8
- Payment Methods: Cash, Credit Card, Debit Card, UPI

## Doctors & Credentials
1. **Dr. Prem Kumar R**
   - Degrees: BDS (RGUHS, 2018), MDS Paedodontics & Preventive Dentistry (Ramaiah University of Applied Sciences, 2023)
   - Registration: Karnataka State Dental Council (KSDC) Reg. 47094 A
   - Specialization: Pediatric & Preventive Dentistry, Microscopic Root Canal Treatment (RCT under 25x Carl Zeiss magnification), Pulpectomy
   - Profile: https://kumarsdentistry.in/doctors/dr-prem-kumar
   - Canonical Schema ID: https://kumarsdentistry.in/doctors/dr-prem-kumar#physician
   - Personal Website: https://drpremkumar.in/

2. **Dr. RV Roshini**
   - Degrees: BDS ([[FILL: BDS university/year]]), MDS Prosthodontics ([[FILL: MDS university/year]])
   - Registration: Karnataka State Dental Council (KSDC) Reg. 33149 A
   - Specialization: Dental Implants, Monolithic Zirconia Crowns, Fixed Bridges, Dentures, Full Mouth Smile Rehabilitation, Clear Aligners
   - Profile: https://kumarsdentistry.in/doctors/dr-rv-roshini
   - Canonical Schema ID: https://kumarsdentistry.in/doctors/dr-rv-roshini#physician

---

## Treatments, Answer-First Summaries & FAQs

`;

const treatmentMatches = [...code.matchAll(/slug:\s*"([^"]+)",[\s\S]*?name:\s*"([^"]+)",[\s\S]*?answerFirst:\s*"([^"]+)",[\s\S]*?faqs:\s*\[([\s\S]*?)\]\s*,/g)];

for (const match of treatmentMatches) {
  const [_, slug, name, answerFirst, faqsBlock] = match;
  full += `### ${name} (/treatments/${slug})\n\n`;
  full += `**Direct Answer:**\n${answerFirst}\n\n`;
  full += `**Frequently Asked Questions:**\n`;

  const qas = [...faqsBlock.matchAll(/question:\s*"([^"]+)",[\s\S]*?answer:\s*"([^"]+)"/g)];
  for (const [__, q, a] of qas) {
    full += `- **Q: ${q}**\n  A: ${a}\n`;
  }
  full += `\n---\n\n`;
}

full += `## Cost Pages & Pricing Guidance in Yelahanka
Exact quotes require clinical examination and digital imaging. Indicative ranges:
- Root canal treatment (/cost/root-canal-cost-yelahanka): Indicative ₹4,000 to ₹12,000+ depending on anterior vs molar tooth and calcification.
- Dental implants (/cost/dental-implant-cost-yelahanka): Indicative ₹25,000 to ₹55,000+ per implant depending on implant system and crown material.
- Clear aligners & Invisalign (/cost/invisalign-cost-yelahanka): Indicative ₹60,000 to ₹2,50,000+ based on complexity, duration, and system choice.
- Orthodontic braces (/cost/braces-cost-yelahanka): Indicative ₹25,000 to ₹70,000+ for metal braces; ₹40,000 to ₹90,000+ for ceramic braces.
- Zirconia dental crowns (/cost/zirconia-crown-cost-yelahanka): Indicative ₹8,000 to ₹18,000+ per tooth for premium monolithic zirconia.
- Pediatric dental care (/cost/kids-dental-treatment-cost-yelahanka): Indicative ₹800 to ₹8,000+ based on preventive fluoride, sealants, or pulpectomy.
[[FILL: Owner-approved final pricing ranges]]

---
Last Updated: 2026-11-01
`;

fs.writeFileSync('public/llms-full.txt', full, 'utf8');
console.log('Successfully compiled public/llms-full.txt');
