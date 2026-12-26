/**
 * Single source of truth for everything the site says about the salon.
 * Edit copy, prices, staff, hours and images here — no component changes needed.
 *
 * Items marked PLACEHOLDER are stand-ins and should be replaced before launch.
 */

/* -------------------------------------------------------------------------- */
/*  Images                                                                    */
/* -------------------------------------------------------------------------- */

/** Unsplash photo helper. Host is allow-listed in next.config.ts. */
const photo = (id: string, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

/* -------------------------------------------------------------------------- */
/*  Salon details                                                             */
/* -------------------------------------------------------------------------- */

export const salon = {
  name: "Hair Edge",
  tagline: "Precision cuts, sculpted beards & skin that glows.",
  address: {
    // Add the shop / plaza number here once confirmed.
    lines: ["Sector I-10 Markaz", "Islamabad, Pakistan"],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hair+Edge+Salon+I-10+Markaz+Islamabad",
  },
  phone: {
    display: "0325 5915876",
    tel: "+923255915876",
    whatsapp: "923255915876",
  },
  // PLACEHOLDER: confirm the real email address.
  email: "hello@hairedge.pk",
  // PLACEHOLDER: confirm the real Instagram handle.
  instagram: {
    handle: "@hairedge.i10",
    url: "https://www.instagram.com/hairedge.i10",
  },
  /** Used so "open now" is right for every visitor, wherever they are. */
  timeZone: "Asia/Karachi",
} as const;

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#stylists", label: "Stylists" },
  { href: "#lookbook", label: "Lookbook" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Opening hours                                                             */
/* -------------------------------------------------------------------------- */

export interface HoursRange {
  /** 24h "HH:mm" */
  open: string;
  close: string;
}

export interface DayHours {
  /** 0 = Sunday … 6 = Saturday, matching Date#getDay(). */
  dayIndex: number;
  label: string;
  ranges: HoursRange[];
}

const everyDay: HoursRange[] = [{ open: "11:00", close: "23:00" }];

/** Displayed Monday → Sunday. Open daily; Friday has a midday break. */
export const weeklyHours: DayHours[] = [
  { dayIndex: 1, label: "Monday", ranges: everyDay },
  { dayIndex: 2, label: "Tuesday", ranges: everyDay },
  { dayIndex: 3, label: "Wednesday", ranges: everyDay },
  { dayIndex: 4, label: "Thursday", ranges: everyDay },
  {
    dayIndex: 5,
    label: "Friday",
    ranges: [
      { open: "11:00", close: "13:00" },
      { open: "14:30", close: "23:00" },
    ],
  },
  { dayIndex: 6, label: "Saturday", ranges: everyDay },
  { dayIndex: 0, label: "Sunday", ranges: everyDay },
];

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

export type ServiceCategoryId = "cuts" | "skin" | "hair" | "bridal";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  blurb: string;
  /** PLACEHOLDER: swap for the salon's own photography. */
  image: string;
  imageAlt: string;
}

export interface Service {
  id: string;
  category: ServiceCategoryId;
  name: string;
  description: string;
  /** PLACEHOLDER estimates: confirm them, they're shown on the menu. */
  durationMin: number;
  /** Starting price in PKR. */
  priceFrom: number;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "cuts",
    label: "Cuts & Beard",
    blurb:
      "Consultation-led cuts and clean beard work, shaped around your face and hair type.",
    image: photo("1621605815971-fbc98d665033", 900),
    imageAlt: "Barber's scissors, comb, clippers and pomade laid out on a dark slate",
  },
  {
    id: "skin",
    label: "Facials & Skin",
    blurb: "Deep-cleansing facials and massage for fresher, calmer skin.",
    image: photo("1570172619644-dfd03ed5d881", 900),
    imageAlt: "A client relaxing during a facial while a mask is brushed on",
  },
  {
    id: "hair",
    label: "Hair Treatments",
    blurb: "Perms, protein repair and scalp care for hair that looks and feels healthier.",
    image: photo("1552374196-c4e7ffc6e126", 900),
    imageAlt: "Portrait of a young man with soft, wavy, medium-length hair",
  },
  {
    id: "bridal",
    label: "Bridal",
    blurb: "Styling for your biggest day, planned with you in advance.",
    image: photo("1480429370139-e0132c086e2a", 900),
    imageAlt: "Groomed man with a neat beard wearing a pinstripe suit",
  },
];

export const services: Service[] = [
  // Cuts & Beard
  {
    id: "beard-trim",
    category: "cuts",
    name: "Beard Trim",
    description: "A clean, even trim that keeps your beard neat and well shaped.",
    durationMin: 20,
    priceFrom: 300,
  },
  {
    id: "haircut",
    category: "cuts",
    name: "Classic Haircut",
    description: "A precise cut, talked through first and finished with care.",
    durationMin: 30,
    priceFrom: 400,
  },
  {
    id: "haircut-beard",
    category: "cuts",
    name: "Haircut & Beard",
    description: "Your haircut and a tidy beard trim, done in a single visit.",
    durationMin: 45,
    priceFrom: 600,
  },
  {
    id: "style-cut-beard",
    category: "cuts",
    name: "Style Cut & Beard (Your Choice)",
    description:
      "Pick the cut you want, from fades to crops and textured styles, with a sharp beard shape-up.",
    durationMin: 60,
    priceFrom: 700,
  },

  // Facials & Skin
  {
    id: "facial-gun-massage",
    category: "skin",
    name: "Facial Gun Massage",
    description:
      "Percussion massage that relaxes the face and gets circulation moving.",
    durationMin: 15,
    priceFrom: 500,
  },
  {
    id: "black-mask-facial",
    category: "skin",
    name: "Black Mask Facial",
    description:
      "A deep-cleansing black mask that lifts dirt and excess oil from the pores.",
    durationMin: 30,
    priceFrom: 1500,
  },
  {
    id: "facial",
    category: "skin",
    name: "Classic Facial",
    description:
      "Cleanse, exfoliate and refresh for visibly clearer, brighter skin.",
    durationMin: 45,
    priceFrom: 3500,
  },
  {
    id: "hydra-facial",
    category: "skin",
    name: "Hydra Facial",
    description:
      "Deep cleansing, gentle exfoliation and hydration for a fresh, glowing finish.",
    durationMin: 60,
    priceFrom: 5500,
  },

  // Hair Treatments
  {
    id: "head-massage",
    category: "hair",
    name: "Head Massage",
    description: "A relaxing scalp massage to ease tension and unwind.",
    durationMin: 20,
    priceFrom: 300,
  },
  {
    id: "hair-protein",
    category: "hair",
    name: "Hair Protein Treatment",
    description:
      "Protein-rich repair that smooths frizz, restores strength and adds shine.",
    durationMin: 90,
    priceFrom: 2500,
  },
  {
    id: "perming",
    category: "hair",
    name: "Perming",
    description:
      "Soft waves or defined curls, planned in a consultation and shaped around your cut.",
    durationMin: 150,
    priceFrom: 8000,
  },

  // Bridal
  {
    id: "bridal",
    category: "bridal",
    name: "Bridal Styling",
    description:
      "Styling for your wedding day. Message us to plan your look and timing.",
    durationMin: 60,
    priceFrom: 1000,
  },
];

/* -------------------------------------------------------------------------- */
/*  Stylists                                                                  */
/* -------------------------------------------------------------------------- */

export interface Stylist {
  id: string;
  name: string;
  /** Used for the "Book with …" button. */
  firstName: string;
  role: string;
  bio: string;
  specialties: string[];
  /** PLACEHOLDER: swap for real portraits. */
  image: string;
  imageAlt: string;
}

export const stylists: Stylist[] = [
  {
    id: "ali",
    name: "Master Ali",
    firstName: "Ali",
    role: "Lead Fade & Scissor Artist",
    bio: "Known for clean fades and scissor work that grows out well. Ali starts every cut with a conversation about your hair and your routine.",
    specialties: ["Skin fades", "Crops", "Textured cuts"],
    image: photo("1519085360753-af0119f7cbe7", 900),
    imageAlt: "Portrait of Master Ali, lead fade and scissor artist",
  },
  {
    id: "bilal",
    name: "Ustad Bilal",
    firstName: "Bilal",
    role: "Dulha & Beard Master",
    bio: "Bilal sculpts beards with patience and a steady hand, and looks after grooms from first consultation to the big day.",
    specialties: ["Beard sculpting", "Wedding grooming", "Shape-ups"],
    image: photo("1506794778202-cad84cf45f1d", 900),
    imageAlt: "Portrait of Ustad Bilal, beard master",
  },
  {
    id: "hamza",
    name: "Hamza",
    firstName: "Hamza",
    role: "Modern Styling Specialist",
    bio: "Hamza keeps up with what's current and makes it work for real life, from middle parts to wolf cuts and everything in between.",
    specialties: ["Middle part", "Wolf cut", "Styling"],
    image: photo("1492562080023-ab3db95bfbce", 900),
    imageAlt: "Portrait of Hamza, modern styling specialist",
  },
  {
    id: "usman",
    name: "Usman",
    firstName: "Usman",
    role: "Skin & Hair Care Expert",
    bio: "Usman looks after the skin and hair health side of things, from facials to protein treatments, so you leave looking rested.",
    specialties: ["Hydra facials", "Protein treatments", "Scalp care"],
    image: photo("1531427186611-ecfd6d936c79", 900),
    imageAlt: "Portrait of Usman, skin and hair care expert",
  },
];

/* -------------------------------------------------------------------------- */
/*  Lookbook                                                                  */
/* -------------------------------------------------------------------------- */

export interface LookbookItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
}

/** PLACEHOLDER photography: replace with the salon's own client work. */
export const lookbook: LookbookItem[] = [
  {
    id: "crop-fade",
    title: "Textured Crop & Skin Fade",
    category: "Cutting",
    image: photo("1622286342621-4bd786c2447c", 900),
    alt: "Close-up of a textured crop with a skin fade, shown from behind",
  },
  {
    id: "scissor-beard",
    title: "Scissor-Sculpted Beard",
    category: "Beard",
    image: photo("1517832606299-7ae9b720a186", 900),
    alt: "Black and white photo of a barber shaping a beard with scissors",
  },
  {
    id: "soft-perm",
    title: "Soft Textured Perm",
    category: "Perming",
    image: photo("1552374196-c4e7ffc6e126", 900),
    alt: "Portrait of a young man with soft, wavy, medium-length hair",
  },
  {
    id: "line-up",
    title: "Razor Line-Up & Fade",
    category: "Cutting & Beard",
    image: photo("1599351431202-1e0f0137899a", 900),
    alt: "Barber using a straight razor for a sharp line-up and beard edge",
  },
  {
    id: "groom",
    title: "Groom’s Day Grooming",
    category: "Bridal",
    image: photo("1480429370139-e0132c086e2a", 900),
    alt: "Groomed man with a neat beard wearing a pinstripe suit",
  },
  {
    id: "side-part",
    title: "Clean Classic Side Part",
    category: "Cutting",
    image: photo("1516914943479-89db7d9ae7f2", 900),
    alt: "Profile of a man with a neat, classic side-parted haircut",
  },
];

/* -------------------------------------------------------------------------- */
/*  Hero imagery                                                              */
/* -------------------------------------------------------------------------- */

export const heroImages = {
  main: {
    src: photo("1567894340315-735d7c361db0", 1400),
    alt: "A barber carefully styling a client's textured fade",
  },
  inset: {
    src: photo("1585747860715-2ba37e788b70", 700),
    alt: "Barber chair in front of a mirror in a warmly lit salon",
  },
} as const;

/* -------------------------------------------------------------------------- */
/*  Reviews & FAQ                                                             */
/* -------------------------------------------------------------------------- */

export interface Review {
  id: string;
  name: string;
  service: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
}

/**
 * PLACEHOLDER: sample reviews so the layout can be judged.
 * Replace with genuine client reviews (with permission) before launch.
 */
export const reviews: Review[] = [
  {
    id: "r1",
    name: "Hassan R.",
    service: "Haircut & Beard",
    rating: 5,
    quote:
      "I walked in with a rough idea and walked out with exactly the cut I needed. He took the time to understand my face shape, and the beard line is razor sharp.",
  },
  {
    id: "r2",
    name: "Faisal A.",
    service: "Perming",
    rating: 5,
    quote:
      "I was nervous about getting a perm, but the consultation made all the difference. Soft, natural waves that take two minutes to style in the morning.",
  },
  {
    id: "r3",
    name: "Talha M.",
    service: "Hydra Facial",
    rating: 5,
    quote:
      "My skin felt clean and fresh without any irritation. A calm space, no rushing, and clear pricing from the start.",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/** PLACEHOLDER policy wording: confirm the details match how the salon operates. */
export const faqs: FaqItem[] = [
  {
    id: "arrival",
    question: "How early should I arrive?",
    answer:
      "Please arrive 5 to 10 minutes before your appointment so we can talk through what you’d like. If you’re running more than 15 minutes late, we may need to shorten your service or move you to the next opening.",
  },
  {
    id: "cancellation",
    question: "What is your cancellation policy?",
    answer:
      "We ask for at least 24 hours’ notice to cancel or reschedule, so we can offer your chair to someone else. Message us on WhatsApp or call and we’ll find a new time. Late cancellations and no-shows may affect priority booking in future.",
  },
  {
    id: "consultation",
    question: "Do you offer consultations?",
    answer:
      "Yes. A consultation is complimentary with every service, and it’s especially useful before a perm or hair treatment. We’ll talk through your hair type, face shape and how much time you want to spend styling.",
  },
  {
    id: "walk-ins",
    question: "Do you take walk-ins?",
    answer:
      "Walk-ins are always welcome. Booking ahead, or sending a quick WhatsApp message, gets you priority seating and a guaranteed time.",
  },
  {
    id: "hours",
    question: "What are your opening hours?",
    answer:
      "We’re open every day from 11 AM to 11 PM. On Fridays we take a short break from 1:00 PM to 2:30 PM.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Hero copy                                                                 */
/* -------------------------------------------------------------------------- */

/** Words in the scrolling ribbon under the hero. */
export const marqueeItems = [
  "Skin fades",
  "Beard sculpting",
  "Soft perms",
  "Hydra facials",
  "Hair protein",
  "Bridal styling",
  "Head massage",
] as const;

export const heroHighlights = [
  "Complimentary consultations",
  "Walk-ins welcome",
] as const;
