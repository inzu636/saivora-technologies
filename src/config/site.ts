import type {
  ExpertiseItem,
  IndustryItem,
  ProcessStep,
  WhyChooseItem,
  CoreValueItem,
  TestimonialItem,
} from "@/types";

function cleanPlaceholder(value: string | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  const lower = trimmed.toLowerCase();
  if (lower.includes("your-") || lower.includes("[your") || lower.includes("example.com")) {
    return "";
  }
  return trimmed;
}

// Official business contact defaults (env vars can override when configured)
export const WHATSAPP_NUMBER = "918406884196";
const OFFICIAL_PHONE = "+91 9508107544";
const OFFICIAL_EMAIL = "mrinzu636@gmail.com";
const OFFICIAL_LOCATION_FULL = "Malika Sanjay Nagar, Malad East, Mumbai, Maharashtra, India";
const OFFICIAL_LOCATION_SHORT = "Malika Sanjay Nagar, Malad East, Mumbai, India";

const rawSiteUrl = cleanPlaceholder(process.env.NEXT_PUBLIC_SITE_URL);
const normalizedSiteUrl = rawSiteUrl ? rawSiteUrl.replace(/\/+$/, "") : "";

const resolvedWhatsapp = cleanPlaceholder(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || WHATSAPP_NUMBER
).replace(/[^\d]/g, "");
const resolvedPhone = cleanPlaceholder(process.env.NEXT_PUBLIC_CONTACT_PHONE) || OFFICIAL_PHONE;
const resolvedEmail = cleanPlaceholder(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || OFFICIAL_EMAIL;
const resolvedLocation =
  cleanPlaceholder(process.env.NEXT_PUBLIC_BUSINESS_LOCATION) || OFFICIAL_LOCATION_FULL;

function formatWhatsappDisplay(digits: string): string {
  if (!digits) return "";
  if (digits.startsWith("91") && digits.length === 12) {
    return `+91 ${digits.slice(2)}`;
  }
  return `+${digits}`;
}

export const siteConfig = {
  companyName: "SAIVORA TECHNOLOGIES",
  shortName: "SAIVORA",
  tagline: "Building Technology. Empowering Businesses.",
  description:
    "SAIVORA TECHNOLOGIES helps businesses grow with modern websites, custom software, web applications, mobile apps, intelligent automation, and scalable digital solutions.",
  shortIntro:
    "Building modern websites, custom software, web applications, mobile apps, and intelligent automation for growing businesses.",
  websiteUrl: normalizedSiteUrl,
  canonicalBase: normalizedSiteUrl || "http://localhost:3000",
  isProductionUrlConfigured: Boolean(normalizedSiteUrl),

  // Official business location
  location: {
    short: OFFICIAL_LOCATION_SHORT,
    full: resolvedLocation,
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Malika+Sanjay+Nagar,+Malad+East,+Mumbai,+Maharashtra,+India&output=embed",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Malika+Sanjay+Nagar,+Malad+East,+Mumbai,+Maharashtra,+India",
  },

  // Official contact details (supports NEXT_PUBLIC_* env overrides)
  contact: {
    email: resolvedEmail,
    emailDisplay: resolvedEmail,
    phone: resolvedPhone,
    phoneDisplay: resolvedPhone,
    whatsapp: resolvedWhatsapp, // Digits only including country code
    whatsappDisplay: formatWhatsappDisplay(resolvedWhatsapp),
    location: resolvedLocation,
  },

  // Social profiles — only rendered publicly when valid URLs are configured.
  social: {
    linkedin: cleanPlaceholder(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: cleanPlaceholder(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: cleanPlaceholder(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  },

  defaultWhatsappMessage:
    "Hello SAIVORA TECHNOLOGIES, I am interested in your services. I would like to discuss my project.",

  // Centralized list of supported technologies — set enabled: false to hide any item.
  expertise: [
    { name: "React.js", category: "Frontend", enabled: true },
    { name: "Next.js", category: "Frontend", enabled: true },
    { name: "Node.js", category: "Backend", enabled: true },
    { name: "Express.js", category: "Backend", enabled: true },
    { name: "MongoDB", category: "Database", enabled: true },
    { name: "Python", category: "Backend", enabled: true },
    { name: "Django", category: "Backend", enabled: true },
    { name: "PostgreSQL", category: "Database", enabled: true },
    { name: "Tailwind CSS", category: "Styling & AI", enabled: true },
    { name: "AI Integrations", category: "Styling & AI", enabled: true },
  ] satisfies ExpertiseItem[],

  whyChooseUs: [
    {
      tag: "Strategy",
      title: "Business-Focused Solutions",
      description:
        "Every engagement begins with understanding your workflows, audience, and operational goals before selecting technologies.",
    },
    {
      tag: "Engineering",
      title: "Modern Technology",
      description:
        "We build with proven, maintainable frameworks and clean TypeScript codebases built for long-term clarity.",
    },
    {
      tag: "Experience",
      title: "Responsive Development",
      description:
        "Every interface is intentionally crafted for desktops, laptops, tablets, Android phones, and iPhones.",
    },
    {
      tag: "Architecture",
      title: "Scalable Architecture",
      description:
        "Modular APIs, structured data layers, and cloud-ready deployment allow new features to evolve cleanly.",
    },
    {
      tag: "Partnership",
      title: "Transparent Communication",
      description:
        "Clear milestones, honest technical guidance, and straightforward updates keep you informed at every step.",
    },
    {
      tag: "Continuity",
      title: "Ongoing Support",
      description:
        "After launch, we help keep your platform updated, fast, secure, and ready for what comes next.",
    },
  ] satisfies WhyChooseItem[],

  workingProcess: [
    {
      number: "01",
      title: "Discovery & Discussion",
      description:
        "We explore your business goals, target audience, core challenges, and functional requirements through focused conversation.",
      deliverables: ["Requirement brief", "Initial scope notes", "Key success priorities"],
    },
    {
      number: "02",
      title: "Planning & Strategy",
      description:
        "We map out the sitemap, feature breakdown, data structure, technical architecture, and delivery milestones clearly.",
      deliverables: ["Information architecture", "Tech stack recommendation", "Project roadmap"],
    },
    {
      number: "03",
      title: "UI/UX Design",
      description:
        "We craft clean interfaces, responsive layout systems, and intuitive user journeys aligned with your brand identity.",
      deliverables: ["Visual design direction", "Component patterns", "Responsive layout specs"],
    },
    {
      number: "04",
      title: "Development",
      description:
        "Our engineers build clean, maintainable frontend, backend, API, and database layers with disciplined version control.",
      deliverables: ["Frontend & backend code", "API & form integration", "Security & validation checks"],
    },
    {
      number: "05",
      title: "Testing & Quality Assurance",
      description:
        "Every route, interaction, form, and responsive breakpoint is tested carefully for speed, accessibility, and reliability.",
      deliverables: ["Cross-device QA", "Performance & SEO checks", "Bug resolution"],
    },
    {
      number: "06",
      title: "Deployment & Support",
      description:
        "We deploy smoothly to production hosting with HTTPS, configure monitoring, and remain available for ongoing updates.",
      deliverables: ["Production deployment", "Domain & SSL check", "Post-launch assistance"],
    },
  ] satisfies ProcessStep[],

  industries: [
    {
      name: "Healthcare",
      description:
        "Clean informational websites, appointment request interfaces, and accessible patient-friendly web portals.",
      solutions: ["Clinic & practice websites", "Appointment request forms", "Department & doctor directories"],
      icon: "heart-pulse",
    },
    {
      name: "Education",
      description:
        "Course showcase portals, institutional websites, and structured academic or student management dashboards.",
      solutions: ["Course & admission sites", "Student/batch dashboards", "Resource & notice portals"],
      icon: "graduation-cap",
    },
    {
      name: "Retail & E-commerce",
      description:
        "Modern online storefronts, structured product catalogs, smooth checkout flows, and order management systems.",
      solutions: ["Online storefront platforms", "Catalog filtering & search", "Order tracking workflows"],
      icon: "store",
    },
    {
      name: "Real Estate",
      description:
        "Property showcase websites, smart filter experiences, and streamlined viewing inquiry capture funnels.",
      solutions: ["Property listing websites", "Location & budget filters", "Direct inquiry workflows"],
      icon: "building-2",
    },
    {
      name: "Hospitality",
      description:
        "Booking-friendly websites, guest inquiry experiences, and crisp visual showcases for hospitality businesses.",
      solutions: ["Hotel & venue websites", "Direct booking inquiry flows", "Gallery & menu showcases"],
      icon: "hotel",
    },
    {
      name: "Manufacturing",
      description:
        "B2B capability websites, internal operations dashboards, and structured inventory or workflow tracking tools.",
      solutions: ["B2B company websites", "Operations & task dashboards", "Inquiry & quotation capture"],
      icon: "factory",
    },
    {
      name: "Startups",
      description:
        "Launch-ready MVP web applications, product landing pages, and scalable architectures built to iterate quickly.",
      solutions: ["MVP web applications", "High-clarity launch sites", "Scalable API foundations"],
      icon: "rocket",
    },
    {
      name: "Professional Services",
      description:
        "Credibility-focused corporate websites and lead-capture flows for consultants, agencies, and service firms.",
      solutions: ["Corporate brand websites", "Service & capability pages", "Consultation inquiry funnels"],
      icon: "briefcase",
    },
  ] satisfies IndustryItem[],

  coreValues: [
    {
      title: "Clarity & Honesty",
      description:
        "Communicating transparently about scope, timelines, and capabilities—never inventing metrics or making empty promises.",
    },
    {
      title: "Engineering Craft",
      description:
        "Prioritizing clean TypeScript architecture, responsive usability, security hygiene, and maintainable code in every build.",
    },
    {
      title: "Business Purpose",
      description:
        "Treating technology as a tool to solve real operational problems and support measurable business growth.",
    },
    {
      title: "User Empathy",
      description:
        "Designing intuitive, fast, accessible interfaces that feel effortless on both desktop and mobile devices.",
    },
    {
      title: "Reliability",
      description:
        "Testing thoroughly before launch and staying available for steady updates, fixes, and technical care.",
    },
    {
      title: "Continuous Growth",
      description:
        "Keeping pace with evolving web frameworks, cloud infrastructure, and practical AI integration patterns.",
    },
  ] satisfies CoreValueItem[],

  // Only populate with genuine, verified client testimonials.
  // The Testimonials section stays hidden while this array is empty.
  testimonials: [] as TestimonialItem[],

  serviceDropdownOptions: [
    "Website Development",
    "Custom Software Development",
    "Web Application Development",
    "E-commerce Development",
    "Mobile App Development",
    "UI/UX Design",
    "AI & Automation",
    "Website Maintenance & Support",
    "Other",
  ],

  budgetOptions: [
    {
      group: "INR (₹)",
      options: [
        "Under ₹10,000",
        "₹10,000–₹25,000",
        "₹25,000–₹50,000",
        "₹50,000–₹1,00,000",
        "Above ₹1,00,000",
      ],
    },
    {
      group: "USD ($)",
      options: ["Under $500", "$500–$1,000", "$1,000–$5,000", "Above $5,000"],
    },
    { group: "Other", options: ["Not decided"] },
  ],
};

export function getWhatsappUrl(customMessage?: string): string | null {
  if (!siteConfig.contact.whatsapp) return null;
  const text = encodeURIComponent(customMessage || siteConfig.defaultWhatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${text}`;
}

export function getEnabledExpertise() {
  return siteConfig.expertise.filter((item) => item.enabled);
}

export function getConfiguredSocials() {
  const entries: Array<{ name: string; href: string; key: "linkedin" | "instagram" | "facebook" }> = [];
  if (siteConfig.social.linkedin) {
    entries.push({ name: "LinkedIn", href: siteConfig.social.linkedin, key: "linkedin" });
  }
  if (siteConfig.social.instagram) {
    entries.push({ name: "Instagram", href: siteConfig.social.instagram, key: "instagram" });
  }
  if (siteConfig.social.facebook) {
    entries.push({ name: "Facebook", href: siteConfig.social.facebook, key: "facebook" });
  }
  return entries;
}
