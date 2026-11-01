import type { DoctorId } from "./doctors";

export type FaqItem = { question: string; answer: string };

export type Treatment = {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroSubtitle: string;
  answerFirst?: string;
  overview: string;
  whoNeedsIt: string[];
  symptoms: string[];
  causes: string[];
  benefits: string[];
  risks: string[];
  process: string[];
  recovery: string;
  duration: string;
  costRange: string;
  successRate: string;
  faqs: FaqItem[];
  relatedSlugs: string[];
  leadDoctor: DoctorId;
  image: string;
  category: string;
  lastUpdated: string;
};

const costNote =
  " Indicative Bangalore ranges; confirm at consultation.";

export const treatments: Treatment[] = [
  {
    slug: "root-canal-treatment",
    name: "Microscopic Root Canal Treatment",
    shortName: "Root Canal Treatment",
    metaTitle: "Root Canal in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Microscopic root canal treatment in Yelahanka by Dr. Prem Kumar R. Gentle single-sitting RCT under 25x magnification. Book now — open 7 days till 9 PM.",
    keywords: [
      "microscopic endodontics dentistry bangalore",
      "microscopic root canal bangalore",
      "root canal treatment Bangalore",
      "microscopic root canal Yelahanka",
      "same day root canal near me",
      "painless root canal Bangalore",
      "root canal on crowned tooth",
      "calcified root canal treatment",
      "pulp chamber root canal",
      "root canal cost Bangalore",
      "root canal specialist Bangalore",
      "dentist for root canal near me",
      "tooth decay under crown root canal",
      "tooth pain relief Yelahanka",
      "endodontist near me",
      "single sitting root canal Bangalore",
      "root canal dentist in yelahanka",
      "microscopic root canal bangalore cost",
      "painless rct singanayakanahalli",
      "endodontist attur main road yelahanka",
      "emergency root canal north bangalore",
      "painless root canal doddaballapur road",
      "microscopic endodontics specialist bangalore",
    ],
    heroSubtitle:
      "Magnification-guided microscopic endodontics at our Attur / Yelahanka New Town clinic—precision canal care with Dr. Prem Kumar R (MDS, KSDC 47094 A).",
    answerFirst: "Microscopic root canal treatment in Yelahanka at Kumar's Microscopic Dental Care removes infected dental pulp under 25x magnification to preserve natural teeth. Performed by specialist Dr. Prem Kumar R (MDS), single-visit options take 45–90 minutes. Call +91 81972 80019 or WhatsApp to book.",
    overview:
      "Root canal treatment removes infected or inflamed pulp from inside a tooth, then cleans and seals the canal system so the natural tooth can be retained. At Kumar's Microscopic Dental Care on Attur Main Road, Yelahanka New Town, Dr. Prem Kumar R (MDS Pediatric & Preventive Dentistry; formerly Associate Professor at Ramaiah) performs many RCTs under microscopic magnification to improve visualisation of fine canals, calcified anatomy, and cracks.",
    whoNeedsIt: [
      "Patients with deep decay reaching the pulp chamber",
      "Teeth with irreversible pulpitis, acute abscess, or lingering sensitivity",
      "Cracked or fractured teeth with pulp involvement",
      "Failed or incomplete prior root canals needing microscopic retreatment",
      "Teeth with decay developing under existing crowns or large fillings",
    ],
    symptoms: [
      "Spontaneous, throbbing, or lingering tooth pain",
      "Sharp pain on biting or extreme temperature sensitivity",
      "Swelling of gum or face near a tooth",
      "Discoloured tooth after trauma",
      "Pimple-like drainage on the gum (fistula)",
    ],
    causes: [
      "Deep dental caries reaching the nerve",
      "Dental trauma or hairline root fracture",
      "Large, deteriorating prior restorations",
      "Bacterial leakage under old crowns and fillings",
      "Cracks allowing bacterial ingress into the pulp chamber",
    ],
    benefits: [
      "Preserves the natural tooth whenever clinically feasible",
      "Relieves infection-related pain safely and quickly",
      "Microscopic magnification detects hidden, extra, or calcified canals",
      "Often completed in a single or few comfortable visits",
    ],
    risks: [
      "Instrument separation or canal ledge (minimized with microscopic protocol)",
      "Post-operative sensitivity for a few days",
      "Need for protective dental crown after RCT on posterior teeth",
      "Rare need for surgical endodontics if root tip healing is delayed",
    ],
    process: [
      "Clinical exam, 3D digital imaging, and vitality pulp testing",
      "Painless local anaesthesia and rubber-dam isolation",
      "Microscopic access, cleaning, and biomechanical shaping under magnification",
      "Laser/ultrasonic disinfection and hermetic obturation (sealing) of canals",
      "Definitive core build-up and custom crown planning",
    ],
    recovery:
      "Mild tenderness for 1–3 days is normal. Soft diet, prescribed medicines if given, and avoiding biting hard foods until final crown placement. Contact us promptly if severe swelling develops.",
    duration:
      "Typically 45–90 minutes per visit; single-sitting RCT available for suitable non-abscessed cases.",
    costRange: `₹4,000 – ₹12,000+ per tooth depending on tooth type (anterior vs molar) and complexity.${costNote}`,
    successRate:
      "When canals are thoroughly disinfected under magnification and promptly sealed with a quality crown, tooth retention rates exceed 95% in clinical literature.",
    faqs: [
      {
        question: "Is microscopic root canal treatment painful?",
        answer: "No. With computerized local anesthesia and 25x surgical magnification, the treatment is gentle, precise, and virtually pain-free.",
      },
      {
        question: "How many visits does a root canal take?",
        answer: "Most primary root canal cases at our Yelahanka clinic are completed in a single 60–90 minute sitting. Severely infected cases with active drainage may require two visits.",
      },
      {
        question: "Why is a microscope necessary for a root canal?",
        answer: "Dental surgical microscopes provide up to 25x magnification and direct coaxial illumination, allowing the endodontist to spot calcified hidden canals, cracks, and avoid procedural errors.",
      },
      {
        question: "Do I always need a crown (cap) after an RCT?",
        answer: "For premolars and molars (back chewing teeth), a crown is strongly recommended to protect against structural fracture under chewing loads. Front teeth may only require a composite restoration if substantial natural enamel remains.",
      },
      {
        question: "How long does a root-canal-treated tooth last?",
        answer: "With an accurate coronal seal (crown) and routine oral hygiene, a root-canal-treated tooth can last decades or a lifetime.",
      },
      {
        question: "What should I eat right after a root canal procedure?",
        answer: "Wait until the numbness completely wears off before chewing. Stick to soft foods like rice, dal, idlis, and curd for the first 24 hours, avoiding hard or sticky foods on the treated side.",
      },
      {
        question: "What is the cost of root canal treatment in Yelahanka?",
        answer: "Root canal treatment costs depend on tooth type (front tooth vs. multi-canal molar) and whether surgical stereomicroscopy is used ([[FILL: exact clinic fee range]]). An intraoral exam and digital RVG radiograph confirm exact pricing.",
      },
      {
        question: "Can a previously failed root canal be retreated (Re-RCT)?",
        answer: "Yes. Under microscope magnification, old filling materials and ledges can be safely cleared, disinfected, and resealed to save the tooth.",
      }
    ],
    relatedSlugs: ["microscopic-dentistry", "crowns", "emergency-dentistry"],
    leadDoctor: "prem",
    image: "/website-images/RCT.webp",
    category: "Endodontics",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortName: "Dental Implants",
    metaTitle: "Dental Implants in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Permanent dental implants in Yelahanka by prosthodontist Dr. RV Roshini. Computer-guided placement & lifelike zirconia crowns. Open 7 days till 9 PM.",
    keywords: [
      "dental implants Bangalore",
      "affordable dental implants near me",
      "low cost dental implants Bangalore",
      "implantologist Yelahanka",
      "tooth implant near me",
      "dental implants cost Bangalore",
      "dental implants cost near me",
      "single tooth implant Bangalore",
      "all on 4 dental implants Bangalore",
      "prosthodontist near me",
      "snap on dentures near me",
      "implant crown Bangalore",
    ],
    heroSubtitle:
      "Titanium implant fixtures restored with custom crowns or bridges for a durable tooth replacement solution.",
    answerFirst: "Dental implants in Yelahanka at Kumar's Microscopic Dental Care provide durable tooth replacements anchored into the jawbone. Led by Dr. RV Roshini, MDS Prosthodontist, surgical placement takes 30–60 minutes followed by custom zirconia crowns. Call +91 81972 80019 or WhatsApp to schedule.",
    overview:
      "Dental implants replace missing tooth roots with biocompatible titanium or ceramic fixtures that fuse securely into the jawbone to support crowns, bridges, or fixed full-arch teeth. At Kumar's Microscopic Dental Care in Yelahanka, implant planning and prosthetic restorations are led by Dr. RV Roshini, MDS Prosthodontist & Implant Specialist.",
    whoNeedsIt: [
      "Adults missing one, multiple, or all natural teeth",
      "Patients unhappy with loose or uncomfortable removable dentures",
      "Those who want permanent fixed teeth without shaving down adjacent healthy teeth",
      "Patients with good or reconstructible jawbone volume",
    ],
    symptoms: [
      "Missing tooth creating difficulty chewing or speech problems",
      "Drifting and tilting of neighboring teeth into gaps",
      "Jawbone loss and facial sagging from long-term missing teeth",
      "Ill-fitting dentures slipping during conversation or meals",
    ],
    causes: [
      "Tooth loss from severe decay, gum disease, or trauma",
      "Failed previous bridges or fractured roots",
      "Congenitally missing teeth",
    ],
    benefits: [
      "Looks, feels, and functions exactly like natural teeth",
      "Preserves adjacent healthy teeth without cutting them down",
      "Prevents bone shrinkage and maintains natural facial structure",
      "Prosthetic crowns and bridges customized by an MDS Prosthodontist",
    ],
    risks: [
      "Mild surgical swelling or bruising during the first 48 hours",
      "Implant integration failure (rare in healthy non-smokers with good oral hygiene)",
      "Need for bone grafting or sinus lift if bone height is reduced",
    ],
    process: [
      "Comprehensive consultation, 3D CBCT digital scan, and bone density evaluation",
      "Computer-guided implant placement under local anesthesia",
      "Healing period (osseointegration) of 8 to 12 weeks for secure bone bonding",
      "Digital scanning and custom abutment placement",
      "Final cementation or screw-retained ceramic/zirconia crown by Dr. RV Roshini",
    ],
    recovery:
      "Soft diet for 3–5 days; maintain gentle oral hygiene around the surgical site. Most patients return to work the next day.",
    duration:
      "Surgical placement takes 30–60 minutes; complete restoration timeline is typically 2–4 months depending on healing speed.",
    costRange: `₹25,000 – ₹55,000+ per implant depending on system (Osstem, Nobel, Straumann) and custom crown selection.${costNote}`,
    successRate:
      "Modern dental implants boast over 98% long-term clinical success when maintained with routine dental check-ups and daily brushing.",
    faqs: [
      {
        question: "How long does a dental implant procedure take?",
        answer: "Placing a single titanium implant fixture takes approximately 30 to 45 minutes under local anesthesia. Osseointegration (bone fusion) follows over 2 to 3 months before crown placement.",
      },
      {
        question: "Is the dental implant surgery painful?",
        answer: "No. Performed under gentle local anesthesia, patients generally experience minimal to no pain during surgery, describing recovery as milder than a routine extraction.",
      },
      {
        question: "How long do dental implants last?",
        answer: "With good oral hygiene and biannual checkups, dental implants routinely last 20 to 25 years or a lifetime.",
      },
      {
        question: "Am I a candidate for dental implants if I have low bone density?",
        answer: "Yes. Advanced techniques like localized bone grafting or sinus lifting performed by Dr. RV Roshini (MDS Prosthodontist) can restore adequate bone support.",
      },
      {
        question: "What is the difference between an implant and a dental bridge?",
        answer: "An implant replaces the missing tooth root independently without trimming adjacent healthy teeth. A bridge requires grinding down neighboring teeth for support.",
      },
      {
        question: "Can diabetic patients safely receive dental implants?",
        answer: "Yes, provided diabetes is reasonably controlled with stable HbA1c levels and sound post-operative care.",
      },
      {
        question: "What is the cost of a dental implant in Yelahanka?",
        answer: "Single tooth dental implant packages (fixture, abutment, and zirconia crown) depend on the international implant system chosen ([[FILL: clinic implant fee range]]).",
      }
    ],
    relatedSlugs: ["crowns", "bridges", "dentures", "smile-designing"],
    leadDoctor: "roshini",
    image: "/website-images/implantsfin.webp",
    category: "Implantology",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "smile-designing",
    name: "Smile Designing",
    shortName: "Smile Design",
    metaTitle: "Smile Design in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Comprehensive smile design & cosmetic rehabilitation in Yelahanka by Dr. RV Roshini. Custom veneers, crowns & alignment. Open 7 days till 9 PM.",
    keywords: [
      "smile designing Bangalore",
      "smile makeover Yelahanka",
      "cosmetic smile design",
    ],
    heroSubtitle:
      "Prosthodontic smile planning that balances aesthetics, bite, and durable restorations.",
    answerFirst: "Smile designing in Yelahanka at Kumar's Microscopic Dental Care plans aesthetic and functional bite harmony using custom ceramic veneers, crowns, and aligners. Led by MDS Prosthodontist Dr. RV Roshini across 2–4 comfortable visits. Call +91 81972 80019 to book your digital smile preview.",
    overview:
      "Smile designing is a structured plan to improve tooth colour, shape, alignment appearance, and lip–tooth display using restorative and cosmetic options. Dr. RV Roshini leads smile design cases involving crowns, veneers, and prosthetic rebuilds at Kumar's Microscopic Dental Care.",
    whoNeedsIt: [
      "Patients unhappy with tooth shape, colour, or uneven edges",
      "Worn or fractured front teeth needing rebuild",
      "Smile gaps or proportions after orthodontic or restorative history",
      "Those seeking coordinated crowns/veneers rather than piecemeal fixes",
    ],
    symptoms: [
      "Self-consciousness about smile appearance",
      "Chipped, uneven, or stained front teeth",
      "Old discoloured crowns or fillings showing at the smile line",
      "Bite wear flattening front teeth",
    ],
    causes: [
      "Developmental enamel defects",
      "Trauma and wear",
      "Age-related changes",
      "Prior dentistry that no longer matches adjacent teeth",
    ],
    benefits: [
      "Plan-first approach reduces mismatched one-tooth fixes",
      "Combines prosthetic expertise with clinical photography/mock-up when useful",
      "Options scaled to budget and tooth structure conservation",
      "Led by a prosthodontist with crown and smile-design focus",
    ],
    risks: [
      "Tooth preparation irreversible for veneers/crowns",
      "Sensitivity after preparation",
      "Colour mismatch if maintenance or bonding protocols are ignored",
      "Need for night guard if grinding is severe",
    ],
    process: [
      "Consultation and smile goals discussion",
      "Photos, shade assessment, bite evaluation",
      "Mock-up or digital preview when indicated",
      "Agreement on veneers, crowns, whitening adjuncts, or aligners referral pathway",
      "Preparation, temporaries, try-in, and cementation",
    ],
    recovery:
      "Temporary restorations may feel bulky for a few days. Avoid hard sticky foods until finals are cemented. Mild sensitivity is common and usually temporary.",
    duration:
      "Planning visit 30–60 minutes; restorative phase often 2–4 visits depending on number of teeth.",
    costRange: `₹15,000 – ₹1,50,000+ depending on number of teeth and materials (composite vs ceramic).${costNote}`,
    successRate:
      "Satisfying esthetic outcomes depend on realistic goals, gum health, and material choice. Ceramic work maintained with good hygiene typically ages more predictably than neglected bonding.",
    faqs: [
      {
        question: "Who leads smile design at Kumar's Dental?",
        answer:
          "Dr. RV Roshini, MDS Prosthodontist, leads crowns, bridges, veneers, and smile design planning—offering prosthodontic restoration and smile rehabilitation at our Yelahanka clinic.",
      },
      {
        question: "Do I always need veneers for smile design?",
        answer:
          "No. Whitening, bonding, orthodontics, or selective crowns may be more appropriate. We recommend the least invasive option that meets a stable functional plan.",
      },
    ],
    relatedSlugs: ["dental-veneers", "crowns", "cosmetic-dentistry", "dental-implants"],
    leadDoctor: "roshini",
    image: "/website-images/smile-makeover.jpg",
    category: "Cosmetic / Prosthodontics",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "invisible-aligners",
    name: "Invisible Aligners",
    shortName: "Invisible Aligners",
    metaTitle: "Invisalign in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Invisalign & clear aligners in Yelahanka with 3D iTero intraoral scanning. See your planned smile simulation chairside. Open 7 days till 9 PM.",
    keywords: [
      "invisible aligners Bangalore",
      "invisalign price Bangalore",
      "invisalign dentist near me",
      "clear aligners cost Bangalore",
      "clear correct aligners",
      "invisalign teeth straightening",
      "orthodontist near me",
      "dentist for braces near me",
      "invisible line for teeth",
      "invisalign aligners Yelahanka",
      "invisalign monthly cost",
      "invisalign retainers",
      "invisalign clear aligners singanayakanahalli",
      "itero 3d teeth scan yelahanka",
      "clear aligner clinic doddaballapur road",
      "invisible braces cost bangalore",
      "clear aligners judicial layout yelahanka",
    ],
    heroSubtitle:
      "Advanced Invisalign® & clear aligners with iTero® 3D intraoral optical scanning—digital preview of your planned smile without messy impressions.",
    answerFirst: "Invisible aligners in Yelahanka at Kumar's Microscopic Dental Care straighten teeth discreetly with custom SmartTrack trays and 3D iTero optical scanning. Evaluated by specialists Dr. RV Roshini and Dr. Prem Kumar R over 6–18 months. Call +91 81972 80019 to book your scan.",
    overview:
      "Invisible aligners (including Invisalign® and specialized clear aligner systems) straighten crooked, crowded, or gapped teeth comfortably and discreetly without metal wires. At Kumar's Microscopic Dental Care in Yelahanka, treatment starts with the state-of-the-art iTero® 3D Intraoral Scanner—capturing 6,000 optical frames per second so you can see a digital preview of your planned smile on screen immediately before beginning.",
    whoNeedsIt: [
      "Adults and teens wanting discreet, unnoticeable teeth straightening",
      "Mild to severe teeth crowding, overlapping, or gaps between teeth",
      "Patients wanting freedom to eat whatever they like and brush easily",
      "Professionals and working adults seeking aesthetic orthodontic alignment",
      "Patients who dislike traditional messy impression trays and pastes",
    ],
    symptoms: [
      "Crowded or overlapping front teeth",
      "Gaps and spaces between teeth",
      "Mild overbite, underbite, or crossbite concerns",
      "Relapse after previous teenage metal braces",
    ],
    causes: [
      "Genetic jaw-to-tooth size mismatch",
      "Premature loss of baby teeth leading to drifting",
      "Tongue thrusting or thumb-sucking habits in childhood",
      "Not wearing retainers after earlier orthodontic treatment",
    ],
    benefits: [
      "High-precision iTero® 3D Optical Scan—zero messy impression paste, zero gag reflex",
      "Instant Smile Outcome Simulator—view your predicted new smile on the iTero screen in minutes",
      "Virtually invisible when worn—no metal brackets or wires",
      "100% removable for meals, brushing, and special occasions",
      "Predictable computerized alignment planned by specialists",
    ],
    risks: [
      "Requires discipline to wear for 20–22 hours daily",
      "Temporary mild tightness during the first 48 hours with each new tray",
      "Must wear retainers after treatment to preserve alignment",
    ],
    process: [
      "Digital 3D Intraoral Scan with iTero® scanner (quick, comfortable, and radiation-free)",
      "Instant Smile Outcome Simulation—see your before & predicted after smile on screen",
      "Custom Invisalign® / Clear Aligner trays fabricated with medical-grade SmartTrack material",
      "Wear your clear trays 20–22 hours daily, switching trays every 1–2 weeks",
      "Periodic virtual / in-clinic checkups followed by custom Vivera retainers",
    ],
    recovery:
      "Zero downtime. Mild tightness for 24–48 hours when switching to a new tray is normal. No tissue cuts or dietary recovery needed.",
    duration:
      "Typically 6–18 months depending on case complexity; mild spacing cases can take as little as 4–6 months.",
    costRange: `₹60,000 – ₹2,50,000+ based on case complexity, system choice (Invisalign vs custom lab systems), and duration.${costNote}`,
    successRate:
      "Over 98% patient satisfaction with high predictability guided by iTero 3D digital planning.",
    faqs: [
      {
        question: "How many hours a day must clear aligners be worn?",
        answer: "Aligners must be worn for 20 to 22 hours per day, removing them only when eating, drinking anything other than plain water, or brushing.",
      },
      {
        question: "How long does Invisalign treatment take compared to braces?",
        answer: "Most cases take between 6 and 18 months. With predictable digital force application and high compliance, treatment duration is often comparable to or faster than braces.",
      },
      {
        question: "Can I see my final smile outcome before starting?",
        answer: "Yes. Our in-house iTero 3D intraoral scanner generates a real-time digital 3D simulation of your expected tooth movement before aligner fabrication begins.",
      },
      {
        question: "Are clear aligners painful?",
        answer: "You may feel mild pressure or tightness for the first 24–48 hours of switching to a new tray, which indicates gentle, active tooth movement.",
      },
      {
        question: "Can clear aligners fix severe crowding and bite issues?",
        answer: "Yes, modern Invisalign attachments and elastics allow orthodontists to correct complex crossbites, overbites, and severe crowding.",
      },
      {
        question: "Do clear aligners affect speech?",
        answer: "You might experience a very minor lisp for the first couple of days as your tongue adjusts to the smooth plastic trays.",
      },
      {
        question: "What do clear aligners cost in Yelahanka?",
        answer: "Clear aligner packages range from lite/express for minor spacing to comprehensive systems for severe bites ([[FILL: aligner fee range]]), with monthly 0% EMI plans.",
      }
    ],
    relatedSlugs: ["metal-braces", "ceramic-braces", "smile-designing", "cosmetic-dentistry"],
    leadDoctor: "roshini",
    image: "/website-images/itero-invisalign-banner.jpg",
    category: "Orthodontics",
    lastUpdated: "2026-10-23",
  },
  {
    slug: "metal-braces",
    name: "Metal Braces",
    shortName: "Metal Braces",
    metaTitle: "Metal Braces in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Reliable metal braces orthodontic treatment in Yelahanka New Town. Correction for crowding, spacing & bites for all ages. Open 7 days till 9 PM.",
    keywords: ["metal braces Bangalore", "braces Yelahanka", "orthodontist near Yelahanka"],
    heroSubtitle:
      "Fixed stainless-steel brackets and wires for predictable orthodontic tooth movement.",
    answerFirst: "Metal braces in Yelahanka at Kumar's Microscopic Dental Care correct teeth crowding, spacing, and bite misalignments using durable stainless-steel brackets. Guided by MDS specialists Dr. Prem Kumar R and team over 12–24 months. Call +91 81972 80019 to schedule an orthodontic consultation.",
    overview:
      "Metal braces remain a highly effective option for correcting crowding, spacing, and many bite problems across ages. Our clinic provides assessment, referral coordination where needed, and integrated hygiene support—including pediatric guidance with Dr. Prem Kumar R for younger patients.",
    whoNeedsIt: [
      "Children, teens, and adults needing comprehensive orthodontics",
      "Moderate to complex crowding or bite correction",
      "Patients who may not comply with removable aligners",
    ],
    symptoms: [
      "Crooked or overlapping teeth",
      "Protruding teeth",
      "Bite that feels uneven or causes cheek biting",
      "Difficulty cleaning crowded contacts",
    ],
    causes: [
      "Heredity",
      "Thumb sucking or tongue thrust in childhood",
      "Early tooth loss",
      "Jaw growth discrepancies",
    ],
    benefits: [
      "Broad range of tooth movements possible",
      "Do not rely on patient tray wear hours",
      "Well-established long-term track record",
      "Often cost-effective versus premium aligner packages",
    ],
    risks: [
      "White spots if hygiene is poor",
      "Soft-tissue ulcers from brackets (manageable with wax)",
      "Root resorption (monitored radiographically when indicated)",
      "Relapse without retainers",
    ],
    process: [
      "Records and treatment plan",
      "Bonding of brackets",
      "Periodic wire changes/adjustments",
      "Debonding and retainer delivery",
      "Retention visits",
    ],
    recovery:
      "Soreness 2–4 days after adjustments is common. Soft foods help. Maintain meticulous brushing and interdental cleaning.",
    duration: "Typically 12–30 months depending on case difficulty and growth.",
    costRange: `₹25,000 – ₹70,000+ for standard metal braces courses.${costNote}`,
    successRate:
      "Highly predictable when patients attend adjustments and protect retainers afterward. Growth and compliance influence timelines.",
    faqs: [
      {
        question: "At what age should kids see a dentist about braces?",
        answer:
          "An early pediatric dental visit with Dr. Prem Kumar R helps spot habit and eruption issues; formal braces timing is individualised, often around adolescence.",
      },
      {
        question: "Do metal braces hurt permanently?",
        answer:
          "No. Pressure after wire changes fades in a few days. Persistent severe pain should be reviewed promptly.",
      },
    ],
    relatedSlugs: ["ceramic-braces", "invisible-aligners", "children-dentistry"],
    leadDoctor: "prem",
    image: "/website-images/braces1.webp",
    category: "Orthodontics",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "ceramic-braces",
    name: "Ceramic Braces",
    shortName: "Ceramic Braces",
    metaTitle: "Ceramic Braces in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Discreet tooth-coloured ceramic braces in Yelahanka. Aesthetic fixed orthodontic treatment for teens & adults. Open 7 days a week till 9 PM.",
    keywords: ["ceramic braces Bangalore", "tooth coloured braces Yelahanka"],
    heroSubtitle:
      "Fixed braces with ceramic brackets that blend better with natural tooth shade.",
    answerFirst: "Ceramic braces in Yelahanka at Kumar's Microscopic Dental Care offer natural tooth-coloured brackets for discreet orthodontic alignment with fixed control. Evaluated by specialist doctors for teens and working adults over 12–24 months. Call +91 81972 80019 for an exam.",
    overview:
      "Ceramic braces work like metal braces but use tooth-coloured or clear brackets for a less noticeable look while still providing fixed orthodontic control.",
    whoNeedsIt: [
      "Image-conscious teens and adults wanting fixed braces aesthetics",
      "Cases suited to fixed appliances rather than aligners",
    ],
    symptoms: [
      "Crowding or spacing needing braces",
      "Preference to avoid metallic smile appearance",
    ],
    causes: [
      "Same developmental and growth factors as other malocclusions",
    ],
    benefits: [
      "More discreet than metal brackets",
      "Fixed—less dependent on removable-tray discipline",
      "Effective for many comprehensive cases",
    ],
    risks: [
      "Brackets can be more brittle than metal",
      "Some ties may stain with diet (tea, turmeric, coffee)",
      "Slightly higher cost than basic metal in many clinics",
      "Hygiene demands remain critical",
    ],
    process: [
      "Orthodontic records and consent",
      "Bonding ceramic brackets",
      "Scheduled adjustments",
      "Debond and retainers",
    ],
    recovery:
      "Similar to metal braces: short-lived pressure after visits; soft diet as needed; excellent oral hygiene.",
    duration: "Often similar to metal braces—commonly 12–30 months.",
    costRange: `₹40,000 – ₹90,000+ depending on system and case.${costNote}`,
    successRate:
      "Comparable tooth movement capability to metal braces for many cases when protocols are followed; material care differs.",
    faqs: [
      {
        question: "Do ceramic braces stain teeth?",
        answer:
          "Brackets themselves are resistant, but elastic ties can discolour. Professional colour choice and diet advice help. Tooth enamel stains are separate hygiene issues.",
      },
      {
        question: "Ceramic vs aligners—which is better?",
        answer:
          "Fixed ceramic braces suit patients who need continuous force without relying on tray hours. Aligners suit disciplined wearers with suitable bite patterns. Exam decides.",
      },
    ],
    relatedSlugs: ["metal-braces", "invisible-aligners", "smile-designing"],
    leadDoctor: "roshini",
    image: "/website-images/braces1.webp",
    category: "Orthodontics",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "children-dentistry",
    name: "Children's Dentistry",
    shortName: "Pediatric Dentistry",
    metaTitle: "Pediatric Dentist in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Specialist pediatric dental clinic in Yelahanka led by Dr. Prem Kumar R (MDS). Gentle child dental care, painless fillings & pulpectomy. Open 7 days till 9 PM.",
    keywords: [
      "pediatric dentist near me",
      "kids dentist Bangalore",
      "pediatric dentist Yelahanka",
      "pediatric dentist Yelahanka New Town",
      "kids dentist Jakkur",
      "pediatric dentist Sahakar Nagar",
      "childrens dental near me",
      "pediatric dental clinic Bangalore",
      "affordable pediatric dentist near me",
      "pediatric dentist for autism near me",
      "special needs pediatric dentist near me",
      "sedation pediatric dentistry near me",
      "cavity filling near me",
      "dentist childrens near me",
      "Dr Prem Kumar pediatric dentist",
      "child tooth extraction",
      "pulpectomy for kids",
      "holistic pediatric dentist near me",
      "kids dentist in singanayakanahalli bangalore",
      "kids dentist singanayakanahalli",
      "pediatric dentist godrej avenues",
      "pediatric dentist in yelahanka",
      "kids dentist doddaballapur road",
      "pediatric dentist bangalore",
      "child dental clinic yelahanka new town",
      "painless root canal for kids bangalore",
    ],
    heroSubtitle:
      "Specialist pediatric dental care in Bangalore & Yelahanka New Town—led by Dr. Prem Kumar R (MDS Pediatric Dentistry, KSDC 47094 A).",
    answerFirst: "Pediatric dentistry in Yelahanka at Kumar's Microscopic Dental Care delivers specialized child dental care from first tooth to adolescence. Led by Dr. Prem Kumar R (MDS Pediatric & Preventive Dentistry, KSDC 47094 A), visits take 20–45 minutes in a gentle setting. Call +91 81972 80019.",
    overview:
      "Pediatric dentistry focuses on the complete oral health and psychological comfort of children from their first baby tooth through adolescence. Dr. Prem Kumar R, MDS Pediatric & Preventive Dentist (formerly Associate Professor at Ramaiah Dental College), practices at Kumar's Microscopic Dental Care on Attur Main Road, Yelahanka New Town—delivering trusted child dentistry, painless fillings, pulpectomy root care, space maintainers, and sensory-friendly care for children with special needs across Bangalore.",
    whoNeedsIt: [
      "Infants for first-year milestone dental check-ups",
      "Toddlers, kids, and school-age children with cavities, toothaches, or nursing decay",
      "Children with fear, dental anxiety, or sensory sensitivity (including autism)",
      "Teens needing early orthodontic intervention and eruption guidance",
    ],
    symptoms: [
      "Toothache, sensitivity, or crying during meals in a child",
      "Visible brown, black, or chalky white spots on milk teeth",
      "Swelling near gums or foul breath in kids",
      "Habits like thumb sucking, mouth breathing, or tongue thrusting",
      "Chipped or knocked-out baby or permanent teeth from playtime falls",
    ],
    causes: [
      "Frequent exposure to sugary snacks, juice bottles, or night nursing",
      "Inadequate brushing technique on developing primary teeth",
      "Deep enamel grooves trapping food particles",
      "Sports accidents or playground falls causing dental trauma",
    ],
    benefits: [
      "Painless, positive dental experiences that prevent adult dental phobia",
      "Preserves baby teeth to ensure correct adult tooth alignment and jaw development",
      "Fluoride treatments and pit-and-fissure sealants that prevent 80% of childhood cavities",
      "Specialist care from a former Associate Professor in Pediatric Dentistry",
    ],
    risks: [
      "Leaving baby tooth decay untreated can lead to severe pain, facial abscess, and damage to underlying adult teeth",
      "Early loss of milk teeth without space maintainers leads to crowded adult teeth",
    ],
    process: [
      "Child-friendly 'Tell-Show-Do' introduction to build trust and calm anxiety",
      "Gentle examination, dietary counseling, and digital low-radiation X-rays if needed",
      "Preventive fluoride varnish application and dental sealant coatings",
      "Painless cavity restorations using tooth-colored biocompatible materials",
      "Customized recall and oral hygiene coaching for parents",
    ],
    recovery:
      "Children resume normal eating and play almost immediately. Soft foods recommended for a few hours if local numbing gel was used.",
    duration:
      "Preventive check-ups take 20–30 minutes; restorative visits are kept brief and comfortable (30–45 minutes).",
    costRange: `₹800 – ₹8,000+ depending on preventive sealants, fillings, or pediatric root pulpectomy.${costNote}`,
    successRate:
      "Exceptional preventive success when paired with positive parental home brushing routines and 6-month check-ups.",
    faqs: [
      {
        question: "When should my child have their first dental visit?",
        answer: "The Indian Society of Pedodontics and Preventive Dentistry recommends the first visit when the first baby tooth erupts or by age 1.",
      },
      {
        question: "Why treat baby teeth if they will naturally fall out?",
        answer: "Milk teeth preserve space for permanent teeth, guide facial jaw development, and enable clear speech and proper chewing. Untreated infections can damage underlying adult tooth buds.",
      },
      {
        question: "Is pediatric dental anesthesia painful for children?",
        answer: "No. Dr. Prem Kumar R uses computer-assisted painless anesthesia delivery systems that deliver numbing solution at controlled physiological rates, eliminating the sting.",
      },
      {
        question: "What is a milk tooth root canal (pulpectomy)?",
        answer: "A pulpectomy gently removes infected pulp tissue inside baby teeth, disinfects the canals, and fills them with resorbable paste to save the tooth until natural exfoliation.",
      },
      {
        question: "What are pit and fissure sealants?",
        answer: "Sealants are protective resin coatings bonded into the deep chewing grooves of permanent molars to prevent food entrapment and reduce cavity risk by up to 80%.",
      },
      {
        question: "What if my child is extremely anxious or uncooperative?",
        answer: "Dr. Prem Kumar R holds an MDS in Paedodontics and employs behavioral guidance techniques including 'Tell-Show-Do', distraction, and positive reinforcement for a tear-free visit.",
      },
      {
        question: "Are parents allowed inside the operatory during treatment?",
        answer: "Yes, parents are welcome to accompany their children, especially during initial examinations and familiarization.",
      },
      {
        question: "Are you open on Sundays for pediatric dental visits?",
        answer: "Yes, our Yelahanka clinic is open every Sunday from 10:00 AM to 9:00 PM so kids never have to miss school for dental appointments.",
      }
    ],
    relatedSlugs: ["teeth-cleaning", "root-canal-treatment", "emergency-dentistry"],
    leadDoctor: "prem",
    image: "/website-images/pedsfin.webp",
    category: "Pediatric Dentistry",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "wisdom-tooth-removal",
    name: "Wisdom Tooth Removal",
    shortName: "Wisdom Tooth Removal",
    metaTitle: "Wisdom Tooth Removal in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Safe & painless wisdom tooth extraction in Yelahanka New Town. Low-trauma surgical removal for impacted third molars. Open 7 days till 9 PM.",
    keywords: [
      "wisdom tooth removal Bangalore",
      "wisdom tooth extraction Yelahanka",
    ],
    heroSubtitle:
      "Evaluation and extraction of third molars that are decayed, impacted, or causing recurrent infection.",
    answerFirst: "Wisdom tooth removal in Yelahanka at Kumar's Microscopic Dental Care relieves recurrent infection, pericoronitis, and pain from impacted third molars. Completed under computerized local anaesthesia in 20–45 minutes with clear aftercare. Call +91 81972 80019 or WhatsApp for appointment.",
    overview:
      "Wisdom teeth (third molars) may need removal when impacted, partially erupted, decayed, or linked to repeated gum infections. We assess with clinical exam and imaging, then plan simple or surgical extraction.",
    whoNeedsIt: [
      "Pain or swelling at the back of the jaw",
      "Food trapping around partially erupted wisdom teeth",
      "Decay in third molars difficult to restore",
      "Orthodontic or prosthetic plans requiring clearance",
    ],
    symptoms: [
      "Localised pain or throbbing at angle of jaw",
      "Swollen, red gum flap (pericoronitis)",
      "Bad taste or difficulty opening mouth",
      "Headache or ear-referred discomfort",
    ],
    causes: [
      "Lack of space for eruption",
      "Angulated/impacted position",
      "Bacterial infection under an operculum",
      "Caries due to inaccessible cleaning",
    ],
    benefits: [
      "Removes source of recurrent infection",
      "Prevents damage to adjacent second molars in select cases",
      "Relieves chronic pericoronitis cycles",
    ],
    risks: [
      "Swelling, bruising, dry socket",
      "Temporary limited mouth opening",
      "Rare nerve sensory change with deep lower impactions (discussed pre-op)",
      "Sinus communication risk with some upper extractions",
    ],
    process: [
      "Exam and radiograph/OPG as needed",
      "Medical history and consent",
      "Local anaesthesia; surgical flap/bone removal if impacted",
      "Tooth sectioning when required; socket care",
      "Post-op instructions and review",
    ],
    recovery:
      "Peak swelling 48–72 hours. Soft diet, no straws/smoking, gentle rinses after 24 hours as advised. Contact clinic for heavy bleeding, fever, or severe pain after day three (possible dry socket).",
    duration:
      "Simple extractions 20–40 minutes; surgical impactions longer. Healing soft tissue 1–2 weeks; bone remodelling continues longer.",
    costRange: `₹3,000 – ₹15,000+ per tooth based on difficulty.${costNote}`,
    successRate:
      "Most patients recover uneventfully with adherence to post-op care. Difficulty grade predicts surgical time and swelling—not a failure rate metric we quote as universal.",
    faqs: [
      {
        question: "Does wisdom tooth extraction hurt?",
        answer: "No. The procedure is performed under profound local anesthesia. You will feel pressure, but no sharp pain. Post-op discomfort is managed with prescribed analgesics.",
      },
      {
        question: "How long is recovery after wisdom tooth surgery?",
        answer: "Most initial swelling and soreness subside within 3 to 5 days. Full soft-tissue healing occurs over 1 to 2 weeks.",
      },
      {
        question: "Do all wisdom teeth need to be removed?",
        answer: "No. If a wisdom tooth has erupted completely, is functional, cleanable, and disease-free, it can be preserved. Removal is indicated for impaction, decay, or repeated pericoronitis infections.",
      },
      {
        question: "What can I eat after wisdom tooth extraction?",
        answer: "Consume soft, cool foods such as smoothies, curd rice, mashed potatoes, and ice cream for the first 48 hours. Avoid hot liquids, spicy dishes, and drinking through a straw.",
      },
      {
        question: "What is a dry socket and how is it prevented?",
        answer: "A dry socket occurs if the blood clot dislodges prematurely from the socket. Avoid spitting, smoking, or using straws for 72 hours post-surgery to maintain the healing clot.",
      },
      {
        question: "Can both upper and lower wisdom teeth be removed together?",
        answer: "Yes, removing both teeth on the same side in a single visit is common and limits your overall recovery period to just one healing phase.",
      }
    ],
    relatedSlugs: ["emergency-dentistry", "teeth-cleaning", "laser-dentistry"],
    leadDoctor: "prem",
    image: "/website-images/extfin.jpeg",
    category: "Oral Surgery",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "teeth-cleaning",
    name: "Teeth Cleaning & Scaling",
    shortName: "Teeth Cleaning",
    metaTitle: "Teeth Cleaning in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Ultrasonic teeth cleaning, scaling & polishing in Yelahanka. Remove tartar, stubborn stains & bad breath. Walk-ins welcome — open 7 days till 9 PM.",
    keywords: [
      "teeth cleaning Bangalore",
      "scaling Yelahanka",
      "dental cleaning near me",
      "walk in teeth cleaning near me",
      "teeth bleaching near me",
      "professional teeth whitening near me",
      "tooth sensitivity treatment",
      "tartar removal Bangalore",
      "dentist for fillings near me",
      "bad breath treatment Bangalore",
      "deep dental cleaning cost",
    ],
    heroSubtitle:
      "Ultrasonic tartar removal and polishing to protect gums, prevent cavities, and brighten your natural smile.",
    answerFirst: "Teeth cleaning and scaling in Yelahanka at Kumar's Microscopic Dental Care removes hardened tartar, bacterial biofilm, and surface stains using gentle ultrasonic scalers. Completed in 30–45 minutes to protect gums and freshen breath. Call +91 81972 80019 to book your slot.",
    overview:
      "Professional teeth cleaning (ultrasonic scaling and polishing) removes calcified tartar (calculus), plaque biofilm, and surface stains from tea, coffee, and tobacco that regular toothbrushing cannot reach. It is the cornerstone of lifelong oral health for children and adults at Kumar's Microscopic Dental Care in Yelahanka, Bangalore.",
    whoNeedsIt: [
      "Anyone with visible yellowish-brown tartar deposits or bleeding gums when brushing",
      "Individuals experiencing chronic bad breath (halitosis) or gum tenderness",
      "Patients due for their 6-monthly routine preventive hygiene check-up",
      "Pre-treatment preparation prior to getting braces, crowns, whitening, or dental implants",
    ],
    symptoms: [
      "Gums bleeding easily during brushing or flossing",
      "Persistent bad breath despite brushing",
      "Rough or yellowish buildup along the gumline",
      "Red, puffy, or tender gums",
    ],
    causes: [
      "Plaque bacteria mineralizing into hard tartar",
      "Crowded teeth creating tight spots difficult to floss",
      "Dietary tannins from tea, coffee, or smoking",
      "Dry mouth accelerating plaque buildup",
    ],
    benefits: [
      "Halts gingivitis and prevents irreversible bone loss and loose teeth (periodontitis)",
      "Leaves teeth smooth, sparkling, and breath noticeably fresher",
      "Allows microscopic early screening for cavities before they turn painful",
    ],
    risks: [
      "Mild, temporary sensitivity to cold drinks for 24–48 hours",
      "Slight gum bleeding during deep tartar cleaning (settles quickly)",
    ],
    process: [
      "Gentle examination of gum pockets and plaque distribution",
      "Painless ultrasonic scaling to vibrate away hard tartar without scraping enamel",
      "Gentle subgingival cleaning if inflamed pockets are present",
      "Rotary paste polishing to remove micro-stains and smooth tooth surfaces",
      "Application of protective fluoride or desensitizing varnish",
    ],
    recovery:
      "No downtime. Mild sensitivity subsides within 1–2 days. Use a soft-bristled brush and lukewarm water.",
    duration: "Usually 30–45 minutes for a full-mouth thorough cleaning session.",
    costRange: `₹800 – ₹3,500 for routine preventive scaling and polishing.${costNote}`,
    successRate:
      "Over 98% of patients see complete resolution of gum bleeding within 7–10 days of professional scaling when accompanied by daily brushing and flossing.",
    faqs: [
      {
        question: "Does ultrasonic teeth cleaning weaken enamel or loosen teeth?",
        answer: "No. Ultrasonic scaling uses high-frequency vibrations and water irrigation to remove hardened tartar (calculus). It does not scrape or damage natural enamel.",
      },
      {
        question: "How often should I get my teeth professionally cleaned?",
        answer: "Dental associations recommend professional scaling and polishing once every 6 months to prevent gingivitis and periodontal bone loss.",
      },
      {
        question: "Will teeth cleaning remove yellow stains?",
        answer: "Scaling removes extrinsic surface stains from tea, coffee, and tobacco, restoring natural tooth brightness. For deep intrinsic yellowing, professional bleaching is advised.",
      },
      {
        question: "Is dental scaling painful?",
        answer: "Routine scaling causes minimal sensation. Patients with inflamed gums or sensitive roots may experience brief tingling, which can be managed with topical numbing gel.",
      },
      {
        question: "Will my teeth feel sensitive after cleaning?",
        answer: "Mild transient sensitivity to cold liquids is normal for 24–48 hours after heavy tartar removal as cleaned root surfaces adapt.",
      },
      {
        question: "What is the cost of teeth cleaning in Yelahanka?",
        answer: "Routine ultrasonic scaling and polishing ranges between [[FILL: scaling fee range]], depending on calculus buildup.",
      }
    ],
    relatedSlugs: ["children-dentistry", "laser-dentistry", "cosmetic-dentistry"],
    leadDoctor: "prem",
    image: "/website-images/routinefin.jpeg",
    category: "Preventive",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "crowns",
    name: "Dental Crowns",
    shortName: "Dental Crowns",
    metaTitle: "Dental Crowns in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Zirconia & ceramic dental crowns in Yelahanka planned by MDS prosthodontist Dr. RV Roshini. Precise bite fit & natural look. Open 7 days till 9 PM.",
    keywords: [
      "dental crowns Bangalore",
      "tooth crown Yelahanka",
      "crown dentist Bangalore",
      "zirconia crown Bangalore",
      "porcelain crown cost Bangalore",
      "crown after root canal",
      "tooth cap price Bangalore",
      "digital impression crown Bangalore",
      "iTero crown scan Bangalore",
      "loose crown on root canal tooth",
      "tooth decay under crown with root canal",
      "zirconia crowns yelahanka new town",
      "ceramic tooth cap singanayakanahalli",
      "prosthodontist for crowns bangalore",
      "cad cam digital crowns doddaballapur road",
      "front tooth ceramic crown cost bangalore",
    ],
    heroSubtitle:
      "Precision-milled zirconia and ceramic caps planned with iTero® 3D optical scanning—restoring structural strength under Dr. RV Roshini (MDS Prosthodontist).",
    answerFirst: "Dental crowns in Yelahanka at Kumar's Microscopic Dental Care protect fractured, heavily filled, or post-RCT teeth with precision monolithic zirconia and ceramic restorations. Designed by Dr. RV Roshini, MDS Prosthodontist, across 2 short visits. Call +91 81972 80019 to schedule.",
    overview:
      "A dental crown (tooth cap) encases a heavily decayed, cracked, or root-canal-treated tooth to protect it from biting fractures while restoring normal chewing and lifelike aesthetics. At Kumar's Microscopic Dental Care in Yelahanka, crowns are digitally scanned using our advanced iTero® 3D Intraoral Scanner—ensuring flawless microscopic margin fit without messy impression pastes—and planned by Dr. RV Roshini, MDS Prosthodontist & Crown Specialist.",
    whoNeedsIt: [
      "Teeth that have undergone root canal treatment to prevent fractures",
      "Heavily decayed teeth with inadequate remaining natural structure for a simple filling",
      "Cracked, worn down, or fractured teeth needing structural reinforcement",
      "Implant abutments needing final aesthetic tooth replacement",
    ],
    symptoms: [
      "Pain or sensitivity when chewing on a large filling or broken tooth",
      "Visible black margins or discoloration around old metal crowns",
      "Loose or dislodged crown on a previously treated root canal tooth",
    ],
    causes: [
      "Extensive cavity destruction",
      "Biting trauma on brittle non-vital teeth",
      "Severe nocturnal teeth grinding (bruxism)",
      "Recurrent decay developing at old crown margins",
    ],
    benefits: [
      "Protects brittle root-canal-treated teeth for decades",
      "Custom shade-matched to blend invisibly with your natural smile",
      "Crafted using premium biocompatible Zirconia, E.max lithium disilicate, or PFM",
      "Designed and cemented under prosthodontic bite-alignment protocols",
    ],
    risks: [
      "Minimal tooth reshaping required to accommodate crown thickness",
      "Temporary sensitivity around the gumline during the first 48 hours",
    ],
    process: [
      "Digital radiographs and bite assessment by Dr. RV Roshini",
      "Precision tooth preparation under magnification and digital intraoral 3D scan",
      "Fitting of a comfortable, natural-looking temporary crown",
      "Precision CAD/CAM lab milling of monolithic Zirconia or ceramic crown",
      "Try-in, bite balance check, and permanent resin cementation",
    ],
    recovery:
      "Patients eat normally right after permanent cementation. Avoid chewing hard bones or ice directly on new crowns.",
    duration: "Usually completed in 2 visits over 3 to 7 days.",
    costRange: `₹5,000 – ₹22,000+ per crown depending on material (Metal-Ceramic vs Multilayer Zirconia vs E.max).${costNote}`,
    successRate:
      "Properly fitted Zirconia crowns designed by an MDS prosthodontist boast 95%+ durability over 15+ years with good oral hygiene.",
    faqs: [
      {
        question: "What is the difference between zirconia and metal-ceramic (PFM) crowns?",
        answer: "Monolithic zirconia is 100% metal-free, biocompatible, and virtually unbreakable. PFM crowns have a metal core that can eventually show a dark line near receding gums.",
      },
      {
        question: "How long does a dental crown last?",
        answer: "High-grade zirconia and ceramic crowns typically last 15 to 20 years or longer with proper oral hygiene and regular dental checkups.",
      },
      {
        question: "How many appointments are needed for a crown?",
        answer: "Typically 2 appointments: Visit 1 for tooth preparation and 3D digital optical scanning with iTero; Visit 2 for trial and precision cementation.",
      },
      {
        question: "Will my prepared tooth feel sensitive while waiting for the permanent crown?",
        answer: "We place a customized temporary crown to protect the tooth against temperature changes and maintain chewing comfort between visits.",
      },
      {
        question: "Can a dental crown fall off or break?",
        answer: "Zirconia crowns are engineered with flexural strengths exceeding 1100 MPa, making fractures extremely rare. If a crown dislodges due to sticky food, it can usually be recemented promptly.",
      },
      {
        question: "What is the cost of a zirconia crown in Yelahanka?",
        answer: "Zirconia crowns in Yelahanka generally vary by aesthetic translucency and lab warranty length ([[FILL: zirconia price range]]).",
      }
    ],
    relatedSlugs: ["bridges", "dental-implants", "root-canal-treatment", "smile-designing"],
    leadDoctor: "roshini",
    image: "/website-images/FMRfin.webp",
    category: "Prosthodontics",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "bridges",
    name: "Dental Bridges",
    shortName: "Dental Bridges",
    metaTitle: "Dental Bridges in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Fixed dental bridges in Yelahanka to replace missing teeth without removable dentures. Prosthodontic care by Dr. RV Roshini. Open 7 days till 9 PM.",
    keywords: ["dental bridges Bangalore", "tooth bridge Yelahanka", "fixed bridge dentist"],
    heroSubtitle:
      "Fixed prostheses that replace missing teeth by anchoring to adjacent crowns—prosthodontist-led.",
    answerFirst: "Dental bridges in Yelahanka at Kumar's Microscopic Dental Care replace one or more missing natural teeth with fixed, non-removable ceramic or zirconia units. Designed by MDS Prosthodontist Dr. RV Roshini in 2–3 visits for seamless chewing and speech. Call +91 81972 80019.",
    overview:
      "A dental bridge replaces one or more missing teeth by linking artificial teeth (pontics) to crowns on neighbouring abutments—or to implants. Dr. RV Roshini plans bridge cases for strength, hygiene access, and aesthetics.",
    whoNeedsIt: [
      "Patients missing teeth with strong adjacent abutments",
      "Those preferring fixed options over removable partials",
      "Select cases where implants are deferred",
    ],
    symptoms: [
      "Gap affecting chewing or speech",
      "Drifting of neighbouring teeth into a space",
      "Desire for fixed replacement without surgery",
    ],
    causes: [
      "Extraction sites left unrestored",
      "Failed long-span restorations",
      "Trauma-related loss",
    ],
    benefits: [
      "Fixed chewing surface without daily removal",
      "Restores smile continuity",
      "Can be designed with hygienic embrasures for cleaning",
    ],
    risks: [
      "Requires preparation of abutment teeth",
      "If abutments fail later, bridge may need remake",
      "Food trapping if hygiene is poor under pontics",
    ],
    process: [
      "Space analysis and abutment evaluation",
      "Preparation and records",
      "Temporary bridge",
      "Final bridge try-in and cementation",
      "Hygiene instruction with floss threaders/interdental brushes",
    ],
    recovery:
      "Short adaptation to new bite. Clean under the pontic daily as taught. Report rocking or sweet sensitivity promptly.",
    duration: "Typically 2–3 visits over 1–2 weeks.",
    costRange: `₹12,000 – ₹60,000+ depending on units and materials.${costNote}`,
    successRate:
      "Longevity tracks abutment health and cleaning under the bridge. Regular recalls help detect cement washout or decay early.",
    faqs: [
      {
        question: "Bridge or implant—which should I choose?",
        answer:
          "Implants spare virgin neighbours but need bone and surgery. Bridges avoid surgery but prepare abutments. Dr. RV Roshini explains both prosthodontic paths honestly.",
      },
      {
        question: "Who designs bridges at Kumar's Dental?",
        answer:
          "Dr. RV Roshini, our prosthodontist for crowns and bridges at the Yelahanka clinic.",
      },
    ],
    relatedSlugs: ["crowns", "dental-implants", "dentures"],
    leadDoctor: "roshini",
    image: "/website-images/FMRfin.webp",
    category: "Prosthodontics",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "dentures",
    name: "Dentures",
    shortName: "Dentures",
    metaTitle: "Dentures in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Complete & partial dentures in Yelahanka New Town. BPS flexible & implant-supported options fitted by prosthodontist Dr. RV Roshini. Open 7 days till 9 PM.",
    keywords: ["dentures Bangalore", "partial dentures Yelahanka", "false teeth Bangalore"],
    heroSubtitle:
      "Removable complete or partial dentures to restore chewing and smile after multiple tooth loss.",
    answerFirst: "Dentures in Yelahanka at Kumar's Microscopic Dental Care replace multiple missing teeth with custom complete, partial, or implant-supported prosthetics. Custom-fitted by Dr. RV Roshini, MDS Prosthodontist, to ensure comfortable chewing and speech. Call +91 81972 80019 to book.",
    overview:
      "Dentures replace several or all teeth in an arch with removable prostheses. As MDS Prosthodontist, Dr. RV Roshini designs partial and complete dentures for retention, speech, and facial support.",
    whoNeedsIt: [
      "Patients missing multiple teeth",
      "Those not candidates for implants presently",
      "Budget-conscious full-arch replacement seekers",
    ],
    symptoms: [
      "Difficulty chewing with remaining teeth",
      "Sunken facial appearance after total tooth loss",
      "Loose old denture",
    ],
    causes: [
      "Advanced decay or periodontal disease",
      "Delayed replacement after extractions",
      "Age-related edentulism",
    ],
    benefits: [
      "Restores basic chewing and aesthetics",
      "Non-surgical option",
      "Can be upgraded later to implant-supported overdentures",
    ],
    risks: [
      "Initial sore spots needing adjustment",
      "Lower complete dentures may feel less stable than uppers",
      "Taste/temperature sensation differs from natural teeth",
    ],
    process: [
      "Primary impressions and jaw relation records",
      "Try-in of wax/teeth setup",
      "Delivery and adjustment visits",
      "Home care and overnight storage guidance",
    ],
    recovery:
      "Expect 2–4 adjustment visits. Soft diet initially; practice speech. Never sleep with unclean dentures.",
    duration: "Often 4–6 visits over 2–4 weeks for conventional complete dentures.",
    costRange: `₹8,000 – ₹50,000+ for partial/complete sets by material.${costNote}`,
    successRate:
      "Comfort improves substantially after skilled adjustments. Ridge anatomy and saliva influence retention—discussed before treatment.",
    faqs: [
      {
        question: "Can dentures look natural?",
        answer:
          "Modern teeth moulds and shade selection help. Dr. RV Roshini focuses on lip support and midline aesthetics during try-in.",
      },
      {
        question: "When should I consider implants under a denture?",
        answer:
          "If stability is inadequate, implant-retained overdentures can help. We assess bone and budget before recommending.",
      },
    ],
    relatedSlugs: ["dental-implants", "bridges", "crowns"],
    leadDoctor: "roshini",
    image: "/website-images/denturefin.jpeg",
    category: "Prosthodontics",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "laser-dentistry",
    name: "Laser Dentistry",
    shortName: "Laser Dentistry",
    metaTitle: "Laser Dentistry in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Minimally invasive dental laser treatments in Yelahanka for gum contouring, frenectomy & infection control. Fast healing — open 7 days till 9 PM.",
    keywords: ["laser dentistry Bangalore", "dental laser Yelahanka"],
    heroSubtitle:
      "Adjunctive laser protocols for selected soft-tissue procedures with comfort-focused care.",
    answerFirst: "Laser dentistry in Yelahanka at Kumar's Microscopic Dental Care performs precise gum contouring, painless frenectomies, and deep root disinfection without scalpels or sutures. Quick, low-bleeding procedures with rapid recovery. Call +91 81972 80019 or WhatsApp to consult.",
    overview:
      "Laser dentistry uses focused light energy for certain soft-tissue procedures such as gingival contouring or assisting in managing inflamed tissues. It complements—not replaces—standard drilling and surgical methods when clinically indicated.",
    whoNeedsIt: [
      "Patients needing minor soft-tissue recontouring",
      "Select cases of gum inflammation adjunct care",
      "Those for whom the clinician judges laser appropriate",
    ],
    symptoms: [
      "Uneven gum display",
      "Localised soft-tissue irritation",
      "Need for precise soft-tissue modification before restorative work",
    ],
    causes: [
      "Altered passive eruption aesthetics",
      "Inflammatory gingival conditions",
      "Restorative margins needing clearer access",
    ],
    benefits: [
      "Often reduced bleeding in soft-tissue work",
      "Precision in selected indications",
      "May reduce suture need in minor procedures",
    ],
    risks: [
      "Not suitable for every hard-tissue task",
      "Thermal risk if protocols ignored (clinician-controlled)",
      "Standard post-op care still required",
    ],
    process: [
      "Diagnosis and indication check",
      "Protective measures and consent",
      "Laser application with settings matched to tissue",
      "Post-op hygiene advice",
    ],
    recovery:
      "Mild tenderness possible. Avoid spicy foods briefly if soft tissue treated. Follow rinses as prescribed.",
    duration: "Many soft-tissue laser adjuncts add 10–30 minutes to a visit.",
    costRange: `₹2,000 – ₹15,000+ depending on procedure scope.${costNote}`,
    successRate:
      "Success depends on correct case selection. Lasers are tools—not magic substitutes for good diagnosis.",
    faqs: [
      {
        question: "Does laser mean painless dentistry always?",
        answer:
          "It can improve comfort in some soft-tissue procedures, but anaesthesia is still used when needed. Hard-tissue dentistry often still needs conventional methods.",
      },
    ],
    relatedSlugs: ["teeth-cleaning", "cosmetic-dentistry", "emergency-dentistry"],
    leadDoctor: "prem",
    image: "/website-images/gumfin.jpeg",
    category: "Adjunctive Technology",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "microscopic-dentistry",
    name: "Microscopic Dentistry",
    shortName: "Microscopic Dentistry",
    metaTitle: "Microscopic Dentistry in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "High-magnification microscopic dentistry in Yelahanka by Dr. Prem Kumar R. 25x Carl Zeiss optical precision for RCT & restorative care. Open 7 days till 9 PM.",
    keywords: [
      "microscopic dentistry Attur",
      "microscopic dentistry Yelahanka New Town",
      "microscopic dentistry Bangalore",
      "dental microscope Yelahanka",
      "magnification dentistry",
    ],
    heroSubtitle:
      "Dental operating microscope protocols at Attur Main Road, Yelahanka New Town—led by Dr. Prem Kumar R.",
    answerFirst: "Microscopic dentistry in Yelahanka at Kumar's Microscopic Dental Care provides diagnostic and restorative precision under 25x magnification with co-axial illumination. Led by Dr. Prem Kumar R (MDS), revealing micro-cracks and hidden root anatomy. Call +91 81972 80019 to consult.",
    overview:
      "Microscopic dentistry uses magnification and illumination—often up to high power such as 25x protocols—to improve the clinician's view of fine anatomy. Dr. Prem Kumar R (formerly Associate Professor at Ramaiah; certified in microscopic dentistry) leads microscopic endodontic care at our Attur Main Road / Yelahanka New Town clinic, offering precision-driven endodontic treatment under surgical magnification.",
    whoNeedsIt: [
      "Patients needing detailed RCT or retreatment assessment",
      "Cracked-tooth evaluation under magnification",
      "Cases where fine canals or margins matter",
    ],
    symptoms: [
      "Complex endodontic symptoms",
      "Unexplained pain needing enhanced inspection",
      "Prior incomplete root canal signs",
    ],
    causes: [
      "Complex canal anatomy",
      "Microfractures",
      "Restorative margins requiring precision",
    ],
    benefits: [
      "Better visualisation of anatomy and cracks",
      "Supports conservative, targeted intervention",
      "Aligns with modern endodontic standards of care",
    ],
    risks: [
      "Longer chair time in some meticulous cases",
      "Magnification aids vision but does not eliminate biological limits",
    ],
    process: [
      "Case selection for microscope use",
      "Isolation and magnification setup",
      "Procedure under enhanced view",
      "Documentation and restorative follow-through",
    ],
    recovery: "Matches the underlying procedure (e.g., RCT recovery norms).",
    duration: "Adds focused time for precision; overall visit length case-dependent.",
    costRange: `Often bundled within microscopic RCT fees; standalone imaging/consult fees vary.${costNote}`,
    successRate:
      "Magnification is an enabling technology that supports quality; outcomes still depend on biology, restoration, and follow-up.",
    faqs: [
      {
        question: "Who provides microscopic dentistry here?",
        answer:
          "Dr. Prem Kumar R, formerly Associate Professor at Ramaiah and certified in microscopic dentistry, leads magnification-guided endodontics at our Attur Main Road / Yelahanka New Town clinic.",
      },
      {
        question: "Is every filling done under a microscope?",
        answer:
          "Not always. We prioritise microscope use where anatomical detail changes decisions—especially root canals.",
      },
    ],
    relatedSlugs: ["root-canal-treatment", "children-dentistry", "emergency-dentistry"],
    leadDoctor: "prem",
    image: "/website-images/rct-under-microscope.jpg",
    category: "Technology / Endodontics",
    lastUpdated: "2026-07-01",
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortName: "Cosmetic Dentistry",
    metaTitle: "Cosmetic Dentistry in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Cosmetic dentistry & smile aesthetics in Yelahanka by Dr. RV Roshini. Teeth whitening, composite bonding & ceramic veneers. Open 7 days till 9 PM.",
    keywords: [
      "cosmetic dentistry Bangalore",
      "smile makeover Yelahanka",
      "aesthetic cosmetic dentist near me",
      "professional teeth whitening near me",
      "laser teeth whitening near me",
      "dental bonding near me",
      "teeth bleaching near me",
      "snap on veneers near me",
      "cosmetic dentist near me",
      "tooth bleaching Bangalore",
      "gap closing dentist Bangalore",
    ],
    heroSubtitle:
      "Transformative aesthetic dental care grounded in biological health, balanced bite principles, and lifelike beauty.",
    answerFirst: "Cosmetic dentistry in Yelahanka at Kumar's Microscopic Dental Care enhances tooth color, shape, alignment, and spacing through personalized aesthetic treatments. Planned by Dr. RV Roshini, MDS Prosthodontist, with minimal enamel removal. Call +91 81972 80019 to book.",
    overview:
      "Cosmetic dentistry enhances the shape, alignment, brightness, and overall harmony of your smile using in-clinic laser teeth whitening, direct composite bonding, custom porcelain veneers, and all-ceramic crowns. At Kumar's Microscopic Dental Care in Yelahanka, all cosmetic smile transformations are customized by Dr. RV Roshini, MDS Prosthodontist & Aesthetic Specialist.",
    whoNeedsIt: [
      "Individuals wanting a noticeably brighter, whiter smile for weddings, photos, or career milestones",
      "Patients with chipped, worn, uneven, or stained front teeth",
      "Those with unsightly gaps between front teeth (diastema) seeking quick closure",
      "Adults seeking replacement of old, discolored, or mismatched composite fillings",
    ],
    symptoms: [
      "Stubborn yellow or dark stains that resist regular brushing",
      "Chipped or jagged enamel edges on front teeth",
      "Uneven tooth lengths creating an unbalanced smile line",
      "Feeling hesitant or self-conscious to smile openly",
    ],
    causes: [
      "Deep enamel discoloration from tea, coffee, smoking, or natural aging",
      "Minor accidental chipping or enamel attrition",
      "Mild orthodontic spacing or tooth size discrepancies",
    ],
    benefits: [
      "Dramatic boost in personal confidence and smile aesthetics",
      "Conservative options ranging from 1-hour laser whitening to porcelain veneers",
      "Designed and executed with prosthodontic precision for natural harmony",
    ],
    risks: [
      "Mild, transient sensitivity following in-clinic whitening (resolves within 24h)",
      "Periodic touch-up maintenance needed for lifestyle-stained teeth",
    ],
    process: [
      "Comprehensive aesthetic evaluation and shade analysis",
      "Digital smile planning and discussion of conservative vs ceramic pathways",
      "In-office laser whitening session or composite bonding sculpting",
      "High-gloss polishing and protective fluoride desensitizing application",
    ],
    recovery: "Zero downtime. Avoid deeply pigmented foods (turmeric, red wine, coffee) for 48 hours.",
    duration: "Laser whitening takes 45–60 minutes; composite bonding is completed in a single visit.",
    costRange: `₹3,000 – ₹1,50,000+ spanning express whitening to full smile rehabilitation.${costNote}`,
    successRate:
      "High patient satisfaction; teeth typically brighten by 4 to 8 shades in a single clinical whitening session.",
    faqs: [
      {
        question: "What treatments are included in cosmetic dentistry?",
        answer: "Cosmetic dentistry includes porcelain veneers, composite bonding, teeth whitening, gum contouring, and full smile makeovers planned with digital 3D scans.",
      },
      {
        question: "Can I preview my smile makeover before starting?",
        answer: "Yes. Using digital intraoral scanning and 3D smile design protocols, we simulate expected tooth length, shape, and alignment before touching enamel.",
      },
      {
        question: "How long do porcelain veneers last?",
        answer: "Custom porcelain and ceramic veneers typically last 10 to 15 years with routine oral hygiene and avoiding habits like biting ice or opening packages with teeth.",
      },
      {
        question: "Does cosmetic dental treatment look natural?",
        answer: "Yes. Dr. RV Roshini (MDS Prosthodontist) customizes shade graduation, incisal translucency, and surface texture to ensure restorations match natural teeth seamlessly.",
      },
      {
        question: "Is tooth enamel damaged during cosmetic bonding or veneers?",
        answer: "Composite bonding requires minimal to zero enamel reduction. Veneers require ultra-conservative microscopic preparation (0.3 to 0.5 mm) within the enamel layer.",
      },
      {
        question: "What is the cost of cosmetic dentistry in Yelahanka?",
        answer: "Cosmetic procedures vary by technique—from conservative composite bonding to custom ceramic veneers ([[FILL: cosmetic price ranges]]).",
      }
    ],
    relatedSlugs: ["smile-designing", "dental-veneers", "teeth-cleaning", "crowns"],
    leadDoctor: "roshini",
    image: "/website-images/whitening.jpeg",
    category: "Cosmetic",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "dental-veneers",
    name: "Dental Veneers",
    shortName: "Dental Veneers",
    metaTitle: "Dental Veneers in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Custom porcelain & composite dental veneers in Yelahanka by Dr. RV Roshini. Fix chipped, discoloured, or gapped teeth. Open 7 days till 9 PM.",
    keywords: [
      "dental veneers Bangalore",
      "porcelain veneers near me",
      "composite veneers near me",
      "snap on veneers near me",
      "affordable veneers near me",
      "dental bonding near me",
      "veneer cost Bangalore",
      "ceramic veneers Yelahanka",
      "porcelain veneers cost near me",
    ],
    heroSubtitle:
      "Ultra-thin custom ceramic shells bonded to front teeth to create a perfectly aligned, bright, natural smile.",
    answerFirst: "Dental veneers in Yelahanka at Kumar's Microscopic Dental Care transform smile aesthetics by placing ultra-thin custom ceramic or composite shells over front teeth. Crafted by MDS Prosthodontist Dr. RV Roshini across 2–3 visits for lifelike translucency. Call +91 81972 80019.",
    overview:
      "Dental veneers are paper-thin, custom-crafted shells of medical-grade porcelain or ceramic bonded to the front surface of teeth to correct deep discoloration, chips, gaps, or minor misalignment. At Kumar's Microscopic Dental Care in Yelahanka, veneers are designed and applied by Dr. RV Roshini, MDS Prosthodontist.",
    whoNeedsIt: [
      "Patients with deep intrinsic tetracycline or fluorosis stains that whitening cannot fix",
      "Chipped, worn, or cracked front teeth needing durable aesthetic restoration",
      "Uneven tooth proportions or gaps between front teeth",
      "Individuals wanting a celebrity-standard, symmetrical smile transformation",
    ],
    symptoms: [
      "Severe discoloration unresponsive to chemical bleaching",
      "Noticeable chips on front smile teeth",
      "Gaps or slightly turned front teeth",
    ],
    causes: [
      "Developmental enamel defects or fluorosis",
      "Wear from aging or trauma",
      "Residual aesthetic spacing",
    ],
    benefits: [
      "Incredible natural optical translucency that mimics real dental enamel",
      "Highly stain-resistant surface that never discolors from tea or coffee",
      "Conserves natural tooth structure compared to full crowns",
      "Designed within an individual facial esthetics framework",
    ],
    risks: [
      "Requires minimal (0.3mm–0.5mm) micro-preparation of front enamel",
      "Cannot chew on extremely hard items like bottle caps or ice cubes",
    ],
    process: [
      "Smile design analysis, photography, and digital 3D aesthetic preview",
      "Micro-conservative enamel preparation and digital optical scanning",
      "Placement of temporary aesthetic veneers",
      "CAD/CAM fabrication of ultra-thin E.max or porcelain veneers",
      "Precision adhesive bonding under rubber-dam isolation by Dr. RV Roshini",
    ],
    recovery: "Patients can smile and eat normally immediately. Mild sensitivity lasts 1–2 days.",
    duration: "Typically completed in 2 visits over 5 to 7 days.",
    costRange: `₹8,000 – ₹25,000+ per tooth depending on composite vs premium pressed E.max ceramic.${costNote}`,
    successRate:
      "Porcelain veneers achieve a 95%+ 10-year success rate when properly bonded and maintained with routine check-ups.",
    faqs: [
      {
        question: "How much do porcelain veneers cost in Bangalore?",
        answer:
          "In Bangalore, porcelain and E.max ceramic veneers typically range from ₹10,000 to ₹25,000 per tooth. Direct composite veneers range from ₹3,500 to ₹8,000 per tooth. Consultations include a detailed aesthetic preview.",
      },
      {
        question: "What is the difference between snap on veneers and permanent porcelain veneers?",
        answer:
          "Snap-on veneers are temporary removable plastic covers that clip over teeth and can trap food particles and bacteria. Permanent porcelain veneers are custom-bonded medical-grade ceramic restorations that provide durable chewing function, natural translucency, and long-term gum health.",
      },
      {
        question: "Do veneers look fake or unnaturally white?",
        answer:
          "Not when crafted by a specialist prosthodontist. Dr. RV Roshini customizes the shade, translucency, and surface texture of each veneer to harmonize with your facial complexion and neighboring teeth for an effortlessly natural look.",
      },
    ],
    relatedSlugs: ["smile-designing", "crowns", "cosmetic-dentistry"],
    leadDoctor: "roshini",
    image: "/website-images/smile-makeover.jpg",
    category: "Cosmetic / Prosthodontics",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "emergency-dentistry",
    name: "Emergency Dentistry",
    shortName: "Emergency Dentistry",
    metaTitle: "Emergency Dentist in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Immediate emergency dental care in Yelahanka for acute toothache, broken teeth, facial swelling & trauma. Open Monday–Sunday 10 AM to 9 PM.",
    keywords: [
      "emergency dentist Yelahanka",
      "emergency dentist near me",
      "dental clinic near me open today",
      "weekend dentist near me",
      "24hr dentist near me",
      "emergency extraction near me",
      "tooth pain Bangalore",
      "dental emergency near me",
      "knocked out tooth emergency",
      "same day dentist Bangalore",
      "walk in dentist Bangalore",
    ],
    heroSubtitle:
      "Immediate care for acute tooth pain, facial swelling, broken restorations, and dental trauma—open Monday to Sunday.",
    answerFirst: "Emergency dentistry in Yelahanka at Kumar's Microscopic Dental Care provides immediate relief for acute toothache, knocked-out teeth, broken crowns, and dental trauma. Open all 7 days from 10:00 AM to 9:00 PM on Attur Main Road. Call +91 81972 80019 immediately.",
    overview:
      "Emergency dentistry provides urgent relief for severe toothaches, acute pulp infections, knocked-out (avulsed) teeth, fractured crowns, facial swelling, and post-extraction bleeding. At Kumar's Microscopic Dental Care in Yelahanka New Town, emergency appointments are prioritized to eliminate pain and save natural teeth. Pediatric dental injuries are promptly managed by Dr. Prem Kumar R.",
    whoNeedsIt: [
      "Patients suffering from unbearable, throbbing toothaches keeping them awake at night",
      "Children and adults with knocked-out, fractured, or displaced teeth from sports or falls",
      "Rapidly developing gum or facial swelling indicating an acute abscess",
      "Sudden loss of a crown, bridge, or large filling leaving sharp edges exposed",
    ],
    symptoms: [
      "Severe, unmanageable dental pain",
      "Visible facial swelling, gum boil, or fever associated with toothache",
      "Bleeding in mouth that does not stop after trauma or extraction",
      "Completely knocked-out tooth or broken jaw bone sensitivity",
    ],
    causes: [
      "Acute pulpitis or apical abscess",
      "Sports accidents, vehicular falls, or blunt trauma to mouth",
      "Sudden catastrophic fracture of an uncapped root-canal tooth",
      "Severe pericoronitis (wisdom tooth infection)",
    ],
    benefits: [
      "Rapid pain elimination with gentle local anesthesia and emergency pulp therapy",
      "Time-sensitive protocols that can replant and save knocked-out teeth within 60 minutes",
      "Clear, calm treatment plan to permanently resolve the underlying infection",
    ],
    risks: [
      "Delaying emergency care can cause dental infections to spread into deep neck spaces (airway risk)",
      "A knocked-out tooth loses viability if not replanted or kept in milk within 1–2 hours",
    ],
    process: [
      "Priority triage—call +91 81972 80019 or walk in for urgent assessment",
      "Rapid digital radiography to pinpoint the source of pain or root fracture",
      "Immediate painless anesthesia and emergency intervention (drainage, emergency pulpotomy, trauma splinting, or gentle extraction)",
      "Prescription of necessary anti-inflammatory and antibacterial medications",
      "Scheduled follow-up for permanent definitive restoration",
    ],
    recovery:
      "Rapid relief within hours. Follow prescribed medications and maintain gentle warm salt-water rinses.",
    duration: "Emergency visits typically take 30–60 minutes for complete pain relief.",
    costRange: `₹1,000 – ₹8,000+ for emergency pain relief and stabilization.${costNote}`,
    successRate:
      "Knocked-out permanent teeth have an 85%+ survival rate when brought in milk and replanted within the first hour of trauma.",
    faqs: [
      {
        question: "What should I do immediately for a severe toothache?",
        answer: "Rinse gently with warm water, take an over-the-counter analgesic (if medically safe for you), and avoid biting on that tooth. Call +91 81972 80019 immediately for same-day relief.",
      },
      {
        question: "Can a knocked-out permanent tooth be saved?",
        answer: "Yes, if re-implanted within 30–60 minutes. Keep the tooth moist in cold milk or saliva without touching the root, and rush to our Yelahanka clinic.",
      },
      {
        question: "Are emergency appointments available on Sundays in Yelahanka?",
        answer: "Yes, Kumar's Microscopic Dental Care is open on Sundays from 10:00 AM to 9:00 PM for acute pain and dental trauma.",
      },
      {
        question: "What if my dental crown or filling falls out?",
        answer: "Keep the crown safe in a clean container, avoid chewing on that side, and visit us for evaluation and prompt recementation.",
      },
      {
        question: "How quickly can you relieve acute dental pain?",
        answer: "We administer rapid computer-controlled anesthesia within minutes of arrival, followed by focused treatment to eradicate the infection.",
      },
      {
        question: "Do you accept walk-in emergency dental patients?",
        answer: "Yes, walk-ins for acute toothache and trauma are accommodated promptly at No.12, 1st Floor, Attur Main Road, Yelahanka New Town.",
      }
    ],
    relatedSlugs: ["root-canal-treatment", "children-dentistry", "wisdom-tooth-removal"],
    leadDoctor: "prem",
    image: "/website-images/dentists-treat-patients-teeth.jpg",
    category: "Emergency",
    lastUpdated: "2026-08-30",
  },
  {
    slug: "itero-3d-scanner",
    name: "iTero® 3D Intraoral Digital Scanning",
    shortName: "iTero® 3D Scanner",
    metaTitle: "iTero 3D Scanner in Yelahanka, Bengaluru | Kumar's Microscopic Dental Care",
    metaDescription: "Digital 3D iTero intraoral scanner in Yelahanka. Optical teeth impressions in 5 minutes with instant Invisalign smile simulation. Open 7 days till 9 PM.",
    keywords: [
      "itero 3d scanner bangalore",
      "digital dental scan bangalore",
      "intraoral scanner yelahanka",
      "3d teeth scanner near me",
      "invisalign 3d scan cost",
      "digital impression dentist bangalore",
      "itero element scanner clinic",
      "digital smile preview scan bangalore",
      "comfortable impression-free dental scan",
      "digital dentistry yelahanka new town",
      "itero scanner singanayakanahalli",
      "3d dental scan doddaballapur road",
      "digital teeth scanning judicial layout",
      "3d intraoral dental scanner bangalore",
    ],
    heroSubtitle:
      "Radiation-free 3D optical scanning capturing 6,000 frames/sec—chairside digital preview of your planned smile in under 5 minutes with comfortable, impression-free scanning.",
    answerFirst: "The iTero 3D intraoral scanner in Yelahanka at Kumar's Microscopic Dental Care captures 6,000 optical frames per second to replace gag-inducing impression pastes. In 5 minutes, see an accurate 3D model and digital smile outcome simulation. Call +91 81972 80019 to book your scan.",
    overview:
      "The iTero® Intraoral Scanner is a revolutionary digital optical imaging system that replaces traditional, messy putty impression trays with a fast, comfortable, high-definition digital wand. At Kumar's Microscopic Dental Care in Yelahanka New Town, our iTero® system creates an exact 3D digital model of your teeth and gums in minutes. Paired with the chairside Outcome Simulator, you can see a high-precision digital preview of your planned smile before deciding on Invisalign® or clear aligner treatment.",
    whoNeedsIt: [
      "Patients planning Invisalign® or clear aligners wanting to preview their planned smile chairside",
      "Patients needing custom zirconia crowns, bridges, or veneers with sub-millimeter margin accuracy",
      "Anyone who prefers comfortable, impression-free scanning without traditional dental trays",
      "Patients tracking wear, teeth grinding, or gum recession with time-lapse 3D comparison technology",
    ],
    symptoms: [
      "Crooked, crowded, or spaced teeth being evaluated for orthodontic alignment",
      "Dislike of traditional alginate impression trays and breathing discomfort",
      "Need for custom dental restorations requiring precision-fit margins",
      "Desire to see a visual preview of planned smile aesthetics before starting treatment",
    ],
    causes: [
      "Advancements in computer-aided design and computer-aided manufacturing (CAD/CAM) in dentistry",
      "Clinical demand for digital workflows from optical scan directly to aligner fabrication",
      "Patient preference for clean, high-tech, comfortable clinical diagnostics",
    ],
    benefits: [
      "Comfortable, impression-free scanning: Completely eliminates messy impression pastes, trays, and throat discomfort",
      "Digital Preview of Your Planned Smile: Watch your teeth digitally align on the iTero screen in real time",
      "Sub-Millimeter Digital Precision: Captures 6,000 optical frames per second for ultra-accurate aligner and crown fit",
      "Fast & Radiation-Free: Complete full-mouth digital scan completed in under 5 minutes with optical light",
      "Direct CAD/CAM Integration: Digital files transmit directly to orthodontic and prosthetic labs",
    ],
    risks: [
      "Requires keeping mouth gently open for 3–5 minutes during the optical wand sweep",
      "Extremely rare cases of severe jaw trismus may require brief pauses during scanning",
    ],
    process: [
      "Clinical oral exam and preparation of teeth surfaces",
      "Gentle optical wand sweep across upper, lower teeth, and bite registration (under 5 minutes)",
      "High-definition 3D colour model generation on the chairside iTero touchscreen",
      "Outcome Simulator launch: view your current smile vs. your planned smile side-by-side",
      "Collaborative treatment planning and digital export to orthodontic or prosthetic lab",
    ],
    recovery:
      "Zero recovery time. Completely non-invasive, comfortable, and painless.",
    duration: "Full dual-arch 3D digital scan and digital preview takes only 15–20 minutes.",
    costRange: `Included in comprehensive clear aligner and smile makeover treatment plans; diagnostic 3D scans from ₹1,500 – ₹3,000.${costNote}`,
    successRate:
      "99.4% first-time digital impression acceptance rate with virtually zero lab remakes compared to traditional silicone impressions.",
    faqs: [
      {
        question: "Does the iTero 3D scanner emit radiation?",
        answer:
          "No. The iTero 3D scanner uses safe, optical light and laser confocal imaging technology. It emits zero ionizing radiation, making it completely safe for pregnant women, teenagers, and children.",
      },
      {
        question: "How does the digital smile preview work?",
        answer:
          "Once the scanner captures your teeth, built-in intelligent algorithms calculate planned tooth movements and display a 3D simulated rendering of your straightened teeth and corrected bite right in front of you.",
      },
      {
        question: "Is the 3D scan really better than traditional impression paste?",
        answer:
          "Yes, significantly! Traditional impressions can warp, tear, or cause discomfort. The iTero digital scan eliminates distortion, fits crowns and aligners with high accuracy, and reduces turnaround time by transmitting files digitally.",
      },
      {
        question: "Who performs the 3D scan at Kumar's Dental in Yelahanka?",
        answer:
          "Our specialists—Dr. Prem Kumar R (MDS) and Dr. RV Roshini (MDS Prosthodontist)—personally supervise digital intraoral scans and review the digital preview of your planned smile with you chairside.",
      },
    ],
    relatedSlugs: ["invisible-aligners", "crowns", "smile-designing", "root-canal-treatment"],
    leadDoctor: "roshini",
    image: "/website-images/itero-invisalign-banner.webp",
    category: "Digital Technology",
    lastUpdated: "2026-10-23",
  },
];

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}

export function getAllTreatmentSlugs(): string[] {
  return treatments.map((t) => t.slug);
}

export function getRelatedTreatments(treatment: Treatment): Treatment[] {
  return treatment.relatedSlugs
    .map((slug) => getTreatment(slug))
    .filter((t): t is Treatment => Boolean(t));
}
