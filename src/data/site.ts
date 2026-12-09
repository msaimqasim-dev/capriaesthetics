/* ------------------------------------------------------------------
 * Capri Aesthetics — centralized site configuration (Phase 2)
 * All client-supplied and provisional content lives here.
 * Items set to `null` are intentionally unconfigured; the UI routes to
 * the inquiry form or communicates pending status honestly.
 * ------------------------------------------------------------------ */

export const site = {
  name: "Capri Aesthetics",
  url: "https://www.injectorcapri.com/",
  slogan: "Beauty beyond the surface.",
  tagline: "The art of aesthetics. The science of care.",
  brandStatement: "Enhance. Restore. Refine.",
  philosophy: "Enhance, never overpower.",
  seoTitle: "Aesthetic Nurse Injector Scottsdale & Phoenix | Capri",
  seoDescription:
    "Meet Capri Wagenti, BSN, RN, an aesthetic nurse injector serving Scottsdale and Phoenix. Explore personalized aesthetics and concierge care.",
  themeColor: "#343B2D",
  instagram: {
    handle: "@injectorcapri",
    url: "https://www.instagram.com/injectorcapri/",
  },
  locations: [
    "Scottsdale, Arizona",
    "Phoenix, Arizona",
    "Greater Phoenix Metropolitan Area",
  ],
};

export const provider = {
  name: "Capri Wagenti",
  shortName: "Capri",
  initials: "CW",
  credentials: "BSN, RN",
  roleShort: "Aesthetic Nurse Injector",
  title:
    "Aesthetic Nurse Injector | Esthetics Background | Family Nurse Practitioner Student",
  /** Authentic portrait from public Instagram reference https://www.instagram.com/p/DfYXnJHhoGE/ (pending final commercial release confirmation). */
  portrait: "/images/provider/capri-wagenti-portrait.webp" as string | null,
  portraitMobile: "/images/provider/capri-wagenti-portrait-mobile.webp" as string | null,
  portraitAlt: "Capri Wagenti, BSN, RN, aesthetic nurse injector, seated in an aesthetic medicine studio",
  introParagraphs: [
    "I'm Capri Wagenti, BSN, RN, an aesthetic nurse injector with a background in esthetics, critical care nursing, and specialized aesthetic training.",
    "My approach combines clinical knowledge with an artistic eye, focusing on thoughtful enhancements that honor your natural features, individuality, and personal goals.",
    "I believe aesthetics is more than appearance — it is an investment in yourself.",
  ],
  /** Complete client-approved biography preserved for expandable view & future Meet Capri page. */
  fullBiography: [
    "My passion for aesthetics began in 2016 through my education and experience in esthetics, where I developed a deep appreciation for skin health, facial anatomy, and the science behind beauty.",
    "My journey into medicine led me to earn my Bachelor of Science in Nursing and spend several years working in critical care and travel nursing across the United States. My experience in intensive care strengthened my clinical judgment, attention to detail, and commitment to patient safety.",
    "Today, I bring that same clinical foundation into aesthetic medicine, combining medical knowledge with artistry to create thoughtful, individualized treatment experiences.",
    "I have pursued specialized education in neurotoxins, dermal fillers, facial balancing, regenerative aesthetics, and skin rejuvenation, and I remain committed to advancing my knowledge through continuing education and my graduate studies to become a Family Nurse Practitioner.",
    "My philosophy is simple: enhance, never overpower. I believe the most beautiful results honor your natural features, preserve individuality, and help you feel confident in your own skin.",
  ],
  missionStatement:
    "My mission is to empower individuals to look and feel their best through personalized, science-informed aesthetic and wellness care. By combining clinical expertise, artistry, patient education, and a commitment to safety, I strive to enhance natural beauty, preserve individuality, inspire lasting confidence, and support graceful aging.",
};

/** Contact details: rendered only when confirmed and populated. Never invented. */
export const contact = {
  email: null as string | null,
  phone: null as string | null,
  /** Secure lead-management endpoint. Null = design preview (no submission or retention). */
  formEndpoint: null as string | null,
};

/** Clinic affiliation: presented as pending until confirmed in writing. */
export const clinic = {
  affiliationStatus: "pending" as "pending" | "confirmed",
  name: null as string | null,
  address: null as string | null,
  phone: null as string | null,
  mapsUrl: null as string | null,
  bookingUrl: null as string | null,
};

/** Booking destinations per pathway. null = not yet configured. */
export const bookings = {
  inClinic: {
    label: "In-Clinic Appointments",
    url: null as string | null,
    inquiry: "In-clinic aesthetic treatments",
  },
  concierge: {
    label: "Concierge Appointments",
    url: null as string | null,
    inquiry: "Concierge aesthetics",
  },
  virtual: {
    label: "Virtual Consultations",
    url: null as string | null,
    inquiry: "Virtual consultations",
  },
  events: {
    label: "Private Events",
    url: null as string | null,
    inquiry: "Private events",
  },
};

export type InquiryOption =
  | "In-clinic aesthetic treatments"
  | "Concierge aesthetics"
  | "Virtual consultations"
  | "Prescription skincare"
  | "Hair restoration"
  | "Private events"
  | "Brand collaborations & partnerships"
  | "Other inquiries";

export const inquiryOptions: InquiryOption[] = [
  "In-clinic aesthetic treatments",
  "Concierge aesthetics",
  "Virtual consultations",
  "Prescription skincare",
  "Hair restoration",
  "Private events",
  "Brand collaborations & partnerships",
  "Other inquiries",
];

/** Homepage section visibility controls (navigation links sync dynamically). */
export const sections = {
  signatureStrip: true,
  meetCapri: true,
  pathways: true,
  treatments: true,
  credibility: true,
  concierge: true,
  booking: true,
  locations: true,
  showJournalPreview: true,
  showShopFavorites: true,
  faq: true,
  contact: true,
  closingCta: true,
};

export type ServiceCategory = "in-clinic" | "concierge";

export interface Service {
  id: string;
  title: string;
  slug: string;
  futureRoute: string;
  category: ServiceCategory;
  description: string;
  potentialTreatments: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: string;
  alt: string;
  visible: boolean;
  bookable: boolean;
  bookingDestination: keyof typeof bookings | null;
  seo: { title: string; description: string };
}

export const services: Service[] = [
  {
    id: "neurotoxins",
    title: "Neurotoxins & Wrinkle Relaxation",
    slug: "neurotoxins",
    futureRoute: "/treatments/neurotoxins",
    category: "in-clinic",
    description:
      "Personalized wrinkle-relaxing treatments tailored to facial movement, expression lines, and individual aesthetic goals.",
    potentialTreatments: [
      "Forehead rejuvenation",
      "Frown lines",
      "Crow's feet",
      "Lower-face treatments",
      "Personalized full-face assessment",
    ],
    image: "/images/treatments/treatment-neurotoxins.webp",
    imageWidth: 960,
    imageHeight: 1200,
    imagePosition: "50% 20%",
    alt: "Aesthetic practitioner conducting a mirror-assisted facial assessment consultation with a client in a bright clinical setting",
    visible: true,
    bookable: false,
    bookingDestination: "inClinic",
    seo: {
      title: "Neurotoxins & Wrinkle Relaxation | Capri Aesthetics",
      description:
        "Personalized wrinkle-relaxing treatments focused on natural facial movement in Scottsdale and Phoenix.",
    },
  },
  {
    id: "fillers",
    title: "Dermal Fillers & Facial Balancing",
    slug: "dermal-fillers-facial-balancing",
    futureRoute: "/treatments/dermal-fillers-facial-balancing",
    category: "in-clinic",
    description:
      "Thoughtfully planned enhancements focused on facial proportions, definition, and natural-looking volume.",
    potentialTreatments: [
      "Lip enhancement",
      "Cheek restoration",
      "Chin and jawline definition",
      "Facial contouring",
      "Volume restoration",
    ],
    image: "/images/treatments/treatment-fillers.webp",
    imageWidth: 900,
    imageHeight: 720,
    imagePosition: "50% 24%",
    alt: "Editorial three-quarter portrait highlighting natural facial proportions and profile balance; illustrative photography, not a treatment result",
    visible: true,
    bookable: false,
    bookingDestination: "inClinic",
    seo: {
      title: "Dermal Fillers & Facial Balancing | Capri Aesthetics",
      description:
        "Natural-looking facial balancing and dermal filler enhancements in Scottsdale and Phoenix.",
    },
  },
  {
    id: "biostimulators",
    title: "Biostimulators & Regenerative Aesthetics",
    slug: "biostimulators-regenerative",
    futureRoute: "/treatments/biostimulators-regenerative",
    category: "in-clinic",
    description:
      "Collagen-stimulating and regenerative treatment options supporting a thoughtful approach to graceful aging.",
    potentialTreatments: [
      "Collagen stimulation",
      "Sculptra (subject to availability)",
      "PRF (subject to clinical review)",
    ],
    image: "/images/treatments/treatment-biostimulators.webp",
    imageWidth: 900,
    imageHeight: 720,
    imagePosition: "50% 50%",
    alt: "Editorial science photograph of a glass pipette dispensing clear formulation onto a sunlit warm stone surface",
    visible: true,
    bookable: false,
    bookingDestination: "inClinic",
    seo: {
      title: "Biostimulators & Regenerative Aesthetics | Capri Aesthetics",
      description:
        "Science-informed collagen-stimulating and regenerative aesthetic options in Scottsdale and Phoenix.",
    },
  },
  {
    id: "laser",
    title: "Laser & Energy-Based Treatments",
    slug: "laser-energy-based",
    futureRoute: "/treatments/laser-energy-based",
    category: "in-clinic",
    description:
      "Advanced energy-based treatment options designed around individual skin concerns, texture, tone, and rejuvenation goals.",
    potentialTreatments: [
      "Laser skin resurfacing",
      "IPL photofacials",
      "RF microneedling",
      "Laser hair removal",
      "Skin rejuvenation",
    ],
    image: "/images/treatments/treatment-laser.webp",
    imageWidth: 900,
    imageHeight: 720,
    imagePosition: "50% 26%",
    alt: "Client receiving a handheld light-based facial care procedure in a clinical treatment room",
    visible: true,
    bookable: false,
    bookingDestination: "inClinic",
    seo: {
      title: "Laser & Energy-Based Treatments | Capri Aesthetics",
      description:
        "Individualized laser and energy-based skin rejuvenation options in Scottsdale and Phoenix.",
    },
  },
  {
    id: "skin-health",
    title: "Advanced Skin Health",
    slug: "advanced-skin-health",
    futureRoute: "/treatments/advanced-skin-health",
    category: "in-clinic",
    description:
      "Personalized skin-focused care designed to address visible skin concerns and support a lasting skincare routine.",
    potentialTreatments: [
      "Chemical peels",
      "Microneedling",
      "Professional facials",
      "Pigmentation management",
      "Personalized skincare regimens",
    ],
    image: "/images/treatments/treatment-skin-health.webp",
    imageWidth: 900,
    imageHeight: 720,
    imagePosition: "50% 45%",
    alt: "Close-up of a relaxing professional facial care treatment applied with gentle hands in warm neutral lighting",
    visible: true,
    bookable: false,
    bookingDestination: "inClinic",
    seo: {
      title: "Advanced Skin Health | Capri Aesthetics",
      description:
        "Personalized skin health and professional facial care in Scottsdale and Phoenix.",
    },
  },
];

export interface ConciergeService {
  id: string;
  title: string;
  description: string;
  visible: boolean;
  bookingDestination: keyof typeof bookings;
  inquiryOption: InquiryOption;
}

export const conciergeServices: ConciergeService[] = [
  {
    id: "concierge-neurotoxin",
    title: "Concierge Neurotoxin Experiences",
    description:
      "Personalized wrinkle-relaxing experiences coordinated for approved mobile and private group appointments.",
    visible: true,
    bookingDestination: "concierge",
    inquiryOption: "Concierge aesthetics",
  },
  {
    id: "prescription-skincare",
    title: "Prescription Skincare",
    description:
      "Personalized options for acne, pigmentation, melasma, fine lines, and uneven skin texture, subject to medical evaluation and authorized prescribing provider approval.",
    visible: true,
    bookingDestination: "virtual",
    inquiryOption: "Prescription skincare",
  },
  {
    id: "hair-restoration",
    title: "Hair Restoration",
    description:
      "Consultation and prescription treatment pathways for men and women experiencing hair thinning or hair loss, subject to authorized prescribing provider approval.",
    visible: true,
    bookingDestination: "virtual",
    inquiryOption: "Hair restoration",
  },
  {
    id: "private-events",
    title: "Private Aesthetic Events",
    description:
      "Thoughtfully coordinated private group appointments, tox parties, bridal celebrations, and personalized aesthetic experiences.",
    visible: true,
    bookingDestination: "events",
    inquiryOption: "Private events",
  },
  {
    id: "virtual-consultations",
    title: "Virtual Consultations",
    description:
      "Convenient remote discussions regarding skincare concerns, hair restoration, aesthetic goals, and appropriate treatment pathways.",
    visible: true,
    bookingDestination: "virtual",
    inquiryOption: "Virtual consultations",
  },
  {
    // Intentionally hidden until client approval.
    id: "chemical-peels-concierge",
    title: "Chemical Peels",
    description: "Pending client approval and clinical confirmation.",
    visible: false,
    bookingDestination: "concierge",
    inquiryOption: "Concierge aesthetics",
  },
];

export const journal = {
  /** Keep false until articles are reviewed and approved. */
  published: false,
  image: "/images/journal/aesthetic-edit.webp",
  imageWidth: 1000,
  imageHeight: 750,
  imageAlt:
    "Serene editorial beauty close-up showing natural skin texture in soft daylight",
  description:
    "A journal exploring aesthetic medicine, treatment education, skincare, and graceful aging.",
  plannedTopics: [
    "Neurotoxins vs. Dermal Fillers: Understanding the Difference",
    "Facial Balancing: A Personalized Approach to Harmony",
    "What to Expect at Your First Wrinkle Relaxation Appointment",
  ],
};

export const shop = {
  /** Keep false until approved product recommendations are supplied. */
  available: false,
  image: "/images/editorial/shop-favorites.webp",
  imageWidth: 1000,
  imageHeight: 750,
  imageAlt:
    "Minimalist unbranded skincare pump bottle and stone vessel in warm directional sunlight; illustrative still life",
  description:
    "A future curated collection of professional skincare, beauty essentials, and thoughtfully selected wellness favorites.",
  categories: [
    "Daily Skincare",
    "Sun Protection",
    "Beauty Essentials",
    "Wellness Favorites",
    "Professional Skincare",
  ],
};

export const analytics = {
  /** Disabled and unconfigured pending privacy & legal review. Never send PII or health details. */
  ga4MeasurementId: null as string | null,
  searchConsoleVerification: null as string | null,
  enabled: false,
};

export const faqs = [
  {
    q: "Where is Capri based?",
    a: "Capri's primary service areas are Scottsdale and Phoenix, Arizona, with select services intended for the Greater Phoenix Metropolitan Area.",
  },
  {
    q: "What aesthetic treatments does Capri offer?",
    a: "Her treatment focus includes neurotoxins, dermal fillers, facial balancing, skin rejuvenation, and personalized aesthetic care. Specific treatments are subject to clinical arrangements and availability.",
  },
  {
    q: "Can I book an individual injectable appointment?",
    a: "Individual injectable appointments are primarily intended to take place in an appropriate clinical setting. Explore the booking section for available appointment pathways.",
  },
  {
    q: "Does Capri offer private aesthetic events?",
    a: "Private group appointments and aesthetic experiences are coordinated subject to individual assessment, appropriate clinical arrangements, and scheduling.",
  },
  {
    q: "Are virtual consultations available?",
    a: "Virtual consultation options are intended to support discussions about skincare, hair restoration, and aesthetic goals, subject to applicable provider and service requirements.",
  },
  {
    q: "Can Capri prescribe medications?",
    a: "Capri is a registered nurse and Family Nurse Practitioner student, not an independent prescribing practitioner. Prescription treatments require medical evaluation and approval from an authorized prescribing provider.",
  },
  {
    q: "How much do treatments cost?",
    a: "Treatment costs depend on the individualized treatment plan, treatment location, and services recommended. Please contact Capri for information about available appointment options.",
  },
];

export const principles = [
  {
    n: "01",
    title: "Personalized assessment",
    text: "Understanding your unique features, proportions, and goals before recommending care.",
  },
  {
    n: "02",
    title: "Clinical knowledge",
    text: "Grounded in critical care nursing, esthetics training, and ongoing graduate education.",
  },
  {
    n: "03",
    title: "Natural-looking enhancements",
    text: "Respecting facial harmony and preserving individuality — never overpowering.",
  },
  {
    n: "04",
    title: "Patient education and long-term confidence",
    text: "Supporting informed choices and a thoughtful approach to graceful aging.",
  },
];

export const credentials = [
  "Bachelor of Science in Nursing",
  "Registered Nurse",
  "Critical Care Nursing Background",
  "Esthetics Education and Experience",
  "Specialized Aesthetic Training",
  "Family Nurse Practitioner Student",
];

/** Unified alias matching configuration conventions referenced across documentation. */
export const SITE_CONFIG = {
  site,
  provider,
  contact,
  clinic,
  bookings,
  sections,
  journal,
  shop,
  analytics,
};
