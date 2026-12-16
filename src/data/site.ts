/**
 * Single source of truth for site content.
 *
 * Guidance from the Operating & Growth Playbook (Dec 2026):
 *  - Only publish VERIFIED product features. Review every item marked `// VERIFY` before launch.
 *  - Screenshots must use fictional sample data. Never publish real customer names,
 *    phone numbers, payments or other private information.
 *  - Testimonials, project photos and partner credentials must be genuine and used with permission.
 */
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faDumbbell,
  faScissors,
  faVideo,
  faWifi,
  faHeadset,
  faUsers,
  faIdCard,
  faCalendarCheck,
  faReceipt,
  faChartLine,
  faBell,
  faRulerCombined,
  faListCheck,
  faBoxesStacked,
  faMoneyBillWave,
  faUserShield,
  faStore,
  faBuilding,
  faSchool,
  faComments,
  faLightbulb,
  faFileSignature,
  faScrewdriverWrench,
  faLifeRing,
  faClipboardCheck,
  faMapLocationDot,
  faHandshake,
  faEye,
  faMobileScreen,
  faHardDrive,
  faNetworkWired,
  faTowerBroadcast,
  faShieldHalved,
  faLaptopMedical,
  faPrint,
  faCloudArrowUp,
} from "@fortawesome/free-solid-svg-icons";

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const company = {
  legalName: "Debsploit Solutions Ltd",
  shortName: "Debsploit",
  tagline: "Practical Software & IT Solutions for Growing Businesses.",
  description:
    "Debsploit Solutions builds management software for gyms and tailoring businesses, and installs and supports CCTV, networking/Wi-Fi and IT systems for businesses and institutions.",
  phone: "+254 727 142 140", // calls
  phoneHref: "tel:+254727142140",
  whatsapp: "254746838304", // WhatsApp only (calls use `phone`); international format, digits only
  email: "info@debsploitsolutions.com",
  privacyEmail: "info@debsploitsolutions.com", // VERIFY: dedicated data-protection contact if available
  location: "Nairobi, Kenya", // VERIFY: add a physical address only if clients can visit
  serviceAreas: ["Nairobi", "Surrounding counties on request"], // VERIFY: list only areas you actually serve
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "By appointment" },
  ],
  socials: {
    facebook: "https://web.facebook.com/profile.php?id=61578636091280",
    x: "https://x.com/debsploit",
    linkedin: "https://www.linkedin.com/in/debsploit-solutions-aa64b3376/",
    instagram: "https://www.instagram.com/debsploit/",
  },
};

export const whatsappLink = (message = "Hello Debsploit, I'd like to make an enquiry.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

/* ------------------------------------------------------------------ */
/* Hero background photos                                              */
/* ------------------------------------------------------------------ */

/**
 * Background photo for each page's hero section. Put the files in public/images/hero/
 * (see the README there for recommended shots and sizes). If a file is missing the hero
 * falls back to solid navy, so pages never look broken.
 * Prefer your own photos of real work; stock photos must be licensed for commercial use.
 */
export type HeroImage = { src: string; alt: string; position?: string };

export const heroImages = {
  // Photo: Andrea Piacquadio, Pexels (free licence) https://www.pexels.com/photo/3757941/
  home: { src: "/images/hero/home.jpg", alt: "Gym member checking in at a front desk computer", position: "70% center" },
  // Photo: Pexels (free licence) https://www.pexels.com/photo/5648426/
  software: { src: "/images/hero/software.jpg", alt: "Business owner working on a laptop at his desk", position: "center 35%" },
  // Photo: Pexels (free licence), gym in Accra https://www.pexels.com/photo/34043579/
  gym: { src: "/images/hero/gym.jpg", alt: "Man lifting a barbell in a gym" },
  // Photo: Isihak Ssembalirwa, Pexels (free licence), Kampala workshop https://www.pexels.com/photo/41123123/
  tailoring: { src: "/images/hero/tailoring.jpg", alt: "Tailor sewing at a machine in a workshop" },
  // Photo: Field Engineer, Pexels (free licence) https://www.pexels.com/photo/442150/
  itServices: { src: "/images/hero/it-services.jpg", alt: "Technician connecting network cables in a server rack" },
  // Photo: Pexels (free licence) https://www.pexels.com/photo/25384403/  Replace with photos of your own installations.
  projects: { src: "/images/hero/projects.jpg", alt: "Security camera mounted on a wall" },
  // Photo: Ninthgrid, Pexels (free licence) https://www.pexels.com/photo/30689114/  Replace with a photo of your own team.
  about: { src: "/images/hero/about.jpg", alt: "Colleagues reviewing work together on a laptop", position: "center 30%" },
} satisfies Record<string, HeroImage>;

/* ------------------------------------------------------------------ */
/* Enquiry options (used by the enquiry form and CTA deep links)       */
/* ------------------------------------------------------------------ */

export const enquiryOptions = [
  { value: "gym-demo", label: "Gym Management System – demo" },
  { value: "tailoring-demo", label: "Tailoring Management System – demo" },
  { value: "software-other", label: "Other software / custom system" },
  { value: "cctv", label: "CCTV installation" },
  { value: "networking", label: "Networking / Wi-Fi" },
  { value: "it-support", label: "IT support" },
  { value: "site-survey", label: "Site survey" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Something else" },
] as const;

export type EnquiryValue = (typeof enquiryOptions)[number]["value"];

export const enquiryHref = (interest: EnquiryValue) => `/contact?interest=${interest}#enquiry`;

/* ------------------------------------------------------------------ */
/* Who we help                                                         */
/* ------------------------------------------------------------------ */

export const audiences = [
  { icon: faDumbbell, label: "Gyms & fitness centres" },
  { icon: faScissors, label: "Tailors & fashion houses" },
  { icon: faStore, label: "Shops & SMEs" },
  { icon: faBuilding, label: "Offices & landlords" },
  { icon: faSchool, label: "Schools & institutions" },
];

/* ------------------------------------------------------------------ */
/* Software products                                                   */
/* ------------------------------------------------------------------ */

export type Feature = { icon: IconDefinition; title: string; description: string };
export type Faq = { q: string; a: string };

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  icon: IconDefinition;
  heroImage: HeroImage;
  enquiry: EnquiryValue;
  /** Product brand and live links, when the product has its own website. */
  brand?: string;
  links?: { website: string; trial?: string; trialLabel?: string; login?: string };
  /** Short trust points shown under the hero buttons. */
  highlights?: string[];
  summary: string;
  audience: string[];
  problem: { title: string; points: string[] };
  features: Feature[];
  /** Paths under /public, e.g. "/screenshots/gym/dashboard.png". Use fictional sample data only. */
  screenshots: { src: string; caption: string }[];
  /** YouTube/Vimeo embed URL of a short screen-recorded demo. Leave empty until recorded. */
  demoVideoUrl: string;
  requirements: string[];
  support: string[];
  faqs: Faq[];
};

export const products: Product[] = [
  {
    // Content verified against the live product site https://fithubke.co.ke (Dec 2026).
    slug: "gym-management-system",
    name: "Gym Management System",
    shortName: "FithubKE",
    icon: faDumbbell,
    heroImage: heroImages.gym,
    enquiry: "gym-demo",
    brand: "FithubKE",
    links: {
      website: "https://fithubke.co.ke/welcome",
      trial: "https://fithubke.co.ke/register-gym",
      trialLabel: "Start 30-day free trial",
      login: "https://fithubke.co.ke/login",
    },
    highlights: ["30 days free", "No credit card required", "No contracts, cancel anytime"],
    summary:
      "FithubKE is gym management software built for Kenyan gyms: members, payments and attendance in one place, with M-Pesa built in.",
    audience: ["Gyms & fitness centres", "Gyms with more than one branch", "Fitness studios & training clubs", "Gym owners, admins and trainers"],
    problem: {
      title: "You got into this to coach, not to chase M-Pesa statements",
      points: [
        "Payments arrive by M-Pesa, cash and bank, and matching them to members takes hours.",
        "Expired memberships go unnoticed and renewals depend on manual follow-up.",
        "Programs and check-ins are scattered across WhatsApp groups.",
        "It is hard to see attendance, revenue and retention across the gym, let alone across branches.",
      ],
    },
    features: [
      { icon: faMoneyBillWave, title: "M-Pesa payments", description: "Members pay by M-Pesa, Airtel Money or card, and you see every payment in one place." },
      { icon: faUserShield, title: "Member approvals", description: "Members join only with your gym's invite code, and you approve every sign-up." },
      { icon: faClipboardCheck, title: "Attendance tracking", description: "Track check-ins and attendance for every member." },
      { icon: faBell, title: "Renewals & billing", description: "Plans, renewals and overdue alerts run themselves." },
      { icon: faChartLine, title: "Revenue reports", description: "Attendance, revenue and retention in clear charts you can act on." },
      { icon: faIdCard, title: "Role-based access", description: "Admins, trainers and members each see only what they need." },
      { icon: faBuilding, title: "Multiple branches", description: "Run every location from one dashboard, with your own logo and branding." },
      { icon: faMobileScreen, title: "Member app", description: "Workouts, progress charts, streaks, badges and a digital membership card. Installs on any phone's home screen." },
      { icon: faComments, title: "Programs & messaging", description: "Build workout plans, send them to members and chat with them in the app. AI workout plans are built from each member's progress." },
    ],
    screenshots: [
      // Real product screenshot. Admin name blurred; use sample data only for any new screenshots.
      { src: "/screenshots/gym/dashboard.png", caption: "FithubKE dashboard: active members, check-ins, revenue and attendance trends" },
    ],
    demoVideoUrl: "",
    requirements: [
      "Any computer, tablet or phone with an up-to-date web browser",
      "An internet connection",
      "Members add the app to their phone's home screen, so no app store download is needed",
    ],
    support: [
      "Set up in minutes: register your gym, then add your logo, plans and branches",
      "Free 30-day trial with no credit card, no contracts, cancel anytime",
      "Local support by phone, WhatsApp and email",
      "Live chat Monday to Friday, 9:00 AM – 6:00 PM EAT",
    ],
    faqs: [
      { q: "Do I need a card to start?", a: "No. You get 30 days free with no credit card required." },
      { q: "What payment methods can my members use?", a: "M-Pesa, Airtel Money or card. Every payment shows up in one place." },
      { q: "Can anyone join my gym?", a: "No. Members join only with your gym's invite code, and you approve every sign-up." },
      { q: "Am I locked into a contract?", a: "No. There are no contracts and you can cancel anytime." },
      { q: "Do my members need to download an app?", a: "No app store download is needed. Members add FithubKE to their phone's home screen and use it like an app." },
      { q: "Can I manage more than one branch?", a: "Yes. All your locations run from one account and one dashboard, with your branding." },
      { q: "How much does it cost?", a: "FithubKE is in an invite-only pilot and plans will be published when it ends. Book a demo or request early access and we will talk you through it." },
    ],
  },
  {
    slug: "tailoring-management-system",
    name: "Tailoring Management System",
    shortName: "Tailoring Management",
    icon: faScissors,
    heroImage: heroImages.tailoring,
    enquiry: "tailoring-demo",
    summary:
      "Keep customer measurements, orders, deadlines and balances organised, so every garment is delivered on time and every shilling is accounted for.",
    audience: ["Tailoring shops", "Fashion houses & designers", "Uniform makers", "Alteration services"],
    problem: {
      title: "Lost measurements and missed deadlines damage your reputation",
      points: [
        "Measurement books get lost, damaged or are hard to search.",
        "Orders are tracked from memory, so deadlines slip.",
        "Deposits and balances are difficult to follow up.",
        "There is no clear picture of work in progress or monthly income.",
      ],
    },
    // VERIFY: confirm every feature below matches the shipped product before publishing.
    features: [
      { icon: faUsers, title: "Customer records", description: "Store customer details and order history so returning clients are served faster." },
      { icon: faRulerCombined, title: "Measurements", description: "Save measurements per customer and garment type, ready to reuse on the next order." },
      { icon: faListCheck, title: "Order tracking", description: "Follow each order from received to cutting, stitching, ready and collected." },
      { icon: faCalendarCheck, title: "Due dates", description: "See what is due today and this week so nothing is delivered late." },
      { icon: faMoneyBillWave, title: "Deposits & balances", description: "Record deposits and outstanding balances on every order." },
      { icon: faBoxesStacked, title: "Reports", description: "Review orders, income and outstanding balances over any period." },
    ],
    screenshots: [],
    demoVideoUrl: "",
    // VERIFY
    requirements: [
      "A computer, laptop or tablet with an up-to-date web browser",
      "A stable internet connection",
      "Optional: receipt printer for order slips",
    ],
    support: [
      "Setup and capture of your existing customers and measurements",
      "Hands-on training for you and your staff",
      "Phone and WhatsApp support during business hours",
      "Ongoing updates and data backups",
    ],
    faqs: [
      { q: "Can I record different measurements for different garments?", a: "Yes. Measurements are stored per customer and garment type so you can reuse them on future orders." },
      { q: "Can more than one staff member use it?", a: "Yes. Each staff member can have their own login. We will help you set this up during onboarding." },
      { q: "Do I need to be good with computers?", a: "No. The system is designed to be simple, and we train you and your team until you are comfortable." },
      { q: "How much does it cost?", a: "Pricing depends on the size of your business and the setup you need. Book a demo and we will send a clear quote." },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ */
/* IT services                                                         */
/* ------------------------------------------------------------------ */

export type ItService = {
  id: string;
  name: string;
  icon: IconDefinition;
  enquiry: EnquiryValue;
  summary: string;
  includes: { icon: IconDefinition; text: string }[];
  idealFor: string[];
};

export const itServices: ItService[] = [
  {
    id: "cctv",
    name: "CCTV Installation",
    icon: faVideo,
    enquiry: "cctv",
    summary:
      "Professionally planned camera systems that cover the right areas, record reliably and let you view your premises from your phone.",
    includes: [
      { icon: faMapLocationDot, text: "Site survey and camera placement plan" },
      { icon: faEye, text: "HD indoor and outdoor cameras with night vision" },
      { icon: faHardDrive, text: "DVR/NVR recording with storage sized to your needs" },
      { icon: faMobileScreen, text: "Remote viewing on phone and computer" },
      { icon: faScrewdriverWrench, text: "Neat cabling, testing and staff handover" },
    ],
    idealFor: ["Shops & offices", "Homes & estates", "Schools", "Warehouses"],
  },
  {
    id: "networking",
    name: "Networking & Wi-Fi",
    icon: faWifi,
    enquiry: "networking",
    summary:
      "Fast, stable and secure wired and wireless networks that reach every room and keep business traffic separate from guests.",
    includes: [
      { icon: faNetworkWired, text: "Structured cabling and network points" },
      { icon: faTowerBroadcast, text: "Wi-Fi coverage design and access point installation" },
      { icon: faShieldHalved, text: "Router and firewall setup with secure guest networks" },
      { icon: faClipboardCheck, text: "Speed and coverage testing on handover" },
      { icon: faScrewdriverWrench, text: "Troubleshooting of slow or unreliable networks" },
    ],
    idealFor: ["Offices", "Hotels & guest houses", "Gyms", "Schools"],
  },
  {
    id: "it-support",
    name: "IT Support",
    icon: faHeadset,
    enquiry: "it-support",
    summary:
      "Dependable help with computers, printers, email and everyday IT, on-site or remotely, so your team can keep working.",
    includes: [
      { icon: faLaptopMedical, text: "Computer setup, repairs and upgrades" },
      { icon: faPrint, text: "Printer and peripheral installation" },
      { icon: faCloudArrowUp, text: "Data backup and email setup" },
      { icon: faUserShield, text: "Antivirus and basic security hardening" },
      { icon: faHeadset, text: "On-call and scheduled maintenance visits" },
    ],
    idealFor: ["Small offices", "Shops & SMEs", "Institutions", "Home offices"],
  },
];

/* ------------------------------------------------------------------ */
/* Processes                                                           */
/* ------------------------------------------------------------------ */

export const howItWorks = [
  { icon: faComments, title: "Tell us", description: "Share what you need through the form, a call or WhatsApp." },
  { icon: faLightbulb, title: "Get a recommendation", description: "We suggest the right software or setup for your business." },
  { icon: faFileSignature, title: "Approve the quote", description: "You receive a clear quote with no hidden costs." },
  { icon: faScrewdriverWrench, title: "We implement", description: "We install, configure and train your team." },
  { icon: faLifeRing, title: "We support", description: "We stay available for support, updates and maintenance." },
];

export const surveyProcess = [
  { title: "Request a survey", description: "Tell us your location and what you need covered or connected." },
  { title: "Site visit", description: "We assess the premises, power, cabling routes and coverage needs." },
  { title: "Proposal & quote", description: "You receive a recommended design and itemised quote." },
  { title: "Installation", description: "We install neatly, test everything and hand over to your team." },
  { title: "Aftercare", description: "We remain available for support, servicing and expansion." },
];

/* ------------------------------------------------------------------ */
/* Proof — only add genuine, permission-cleared content                */
/* ------------------------------------------------------------------ */

export type Testimonial = { quote: string; name: string; role: string; organisation: string };
export const testimonials: Testimonial[] = [];

export type Credential = { name: string; logo?: string; href?: string };
export const credentials: Credential[] = [];

export type Project = {
  title: string;
  category: "Software" | "CCTV" | "Networking" | "IT Support";
  location: string;
  summary: string;
  outcome: string;
  /** Path under /public. Real installation photos or product screenshots with sample data only. */
  image?: string;
  testimonial?: { quote: string; name: string; role: string };
};

/** Add real, completed projects here. The Projects page shows an empty state until this has entries. */
export const projects: Project[] = [];

/* ------------------------------------------------------------------ */
/* Partners                                                            */
/* ------------------------------------------------------------------ */

export const partnerTypes = [
  { icon: faHandshake, title: "Referral partners", description: "Introduce clients who need software or IT services and earn a referral reward." },
  { icon: faStore, title: "Hardware suppliers", description: "Work with us on CCTV, networking and computer equipment for joint projects." },
  { icon: faBuilding, title: "Industry associations", description: "Bring practical digital tools to gyms, tailors and SMEs in your network." },
];
