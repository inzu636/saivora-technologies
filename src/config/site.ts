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
  if (lower.includes("your-") || lower.includes("example.com")) return "";
  return trimmed;
}

const rawSiteUrl = cleanPlaceholder(process.env.NEXT_PUBLIC_SITE_URL);
const normalizedSiteUrl = rawSiteUrl ? rawSiteUrl.replace(/\/+$/, "") : "";

const rawWhatsapp = cleanPlaceholder(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/[^\d]/g, "");

export const siteConfig = {
  companyName: "SAIVORA TECHNOLOGIES",
  shortName: "SAIVORA",
  tagline: "Technology with Purpose",
  description:
    "SAIVORA TECHNOLOGIES helps businesses transform their ideas into powerful digital products through custom software, modern web applications, intelligent automation, and scalable technology solutions.",
  shortIntro:
    "Engineering modern websites, custom software, scalable web applications, intelligent automation, and purposeful digital solutions for growing businesses.",
  websiteUrl: normalizedSiteUrl,
  canonicalBase: normalizedSiteUrl || "http://localhost:3000",
  isProductionUrlConfigured: Boolean(normalizedSiteUrl),

  // Contact details — populated via environment variables or updated directly here.
  // Leave blank to hide cleanly until verified details are available.
  contact: {
    email: cleanPlaceholder(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    whatsapp: rawWhatsapp, // Digits only including country code, e.g. "919876543210"
    whatsappDisplay: cleanPlaceholder(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
    location: cleanPlaceholder(process.env.NEXT_PUBLIC_BUSINESS_LOCATION),
  },

  // Social profiles — only rendered publicly when valid URLs are configured.
  social: {
    linkedin: cleanPlaceholder(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: cleanPlaceholder(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: cleanPlaceholder(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  },

  defaultWhatsappMessage:
    "Hello SAIVORA TECHNOLOGIES, I would like to discuss a project consultation.",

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
      tag: "Approach",
      title: "Custom-Built Solutions",
      description:
        "Every product begins with your business workflows, users, and goals—never forced into rigid one-size-fits-all templates.",
    },
    {
      tag: "Stack",
      title: "Modern Technologies",
      description:
        "Proven, maintainable frameworks and clean TypeScript foundations keep your platform reliable and easy for teams to evolve.",
    },
    {
      tag: "Architecture",
      title: "Scalable Architecture",
      description:
        "Modular APIs, clean data models, and cloud-ready deployment patterns allow new features and capacity to grow smoothly.",
    },
    {
      tag: "Experience",
      title: "User-Focused Design",
      description:
        "Thoughtful hierarchy, crisp dark/light readability, and accessible interactions turn complex tools into intuitive experiences.",
    },
    {
      tag: "Continuity",
      title: "Reliable Support",
      description:
        "Structured post-launch updates, performance tuning, security hygiene, and responsive technical assistance when you need it.",
    },
    {
      tag: "Partnership",
      title: "Transparent Communication",
      description:
        "Honest technical recommendations, clear milestones, and open documentation keep you in complete control of your product.",
    },
  ] satisfies WhyChooseItem[],

  workingProcess: [
    {
      number: "01",
      title: "Discovery & Planning",
      description:
        "We analyze business objectives, target users, operational bottlenecks, and technical scope to establish a clear roadmap.",
    },
    {
      number: "02",
      title: "UI/UX Design",
      description:
        "We craft clean interfaces, responsive layouts, and cohesive design systems focused on clarity and effortless usability.",
    },
    {
      number: "03",
      title: "Development",
      description:
        "Engineers build fast, maintainable frontend, backend, API, and database layers using modern best practices.",
    },
    {
      number: "04",
      title: "Testing & Quality Assurance",
      description:
        "Every flow is checked across desktop, laptop, tablet, and mobile viewports for reliability, accessibility, and speed.",
    },
    {
      number: "05",
      title: "Deployment",
      description:
        "We configure production builds, environment secrets, security headers, and smooth launches on your chosen hosting platform.",
    },
    {
      number: "06",
      title: "Maintenance & Support",
      description:
        "Ongoing updates, bug fixes, security maintenance, and iterative feature enhancements keep your product performing smoothly.",
    },
  ] satisfies ProcessStep[],

  industries: [
    {
      name: "Hospitality",
      description:
        "Booking-friendly websites, guest inquiry flows, and digital showcase platforms built for modern hospitality businesses.",
      icon: "hotel",
    },
    {
      name: "Healthcare",
      description:
        "Clean informational websites, appointment request workflows, and accessible patient-friendly web interfaces.",
      icon: "heart-pulse",
    },
    {
      name: "Education",
      description:
        "Course portals, academic websites, and structured learning or student management dashboard concepts.",
      icon: "graduation-cap",
    },
    {
      name: "Real Estate",
      description:
        "Property listing showcases, search and filter experiences, and streamlined viewing inquiry funnels.",
      icon: "building-2",
    },
    {
      name: "Retail & E-commerce",
      description:
        "Responsive online stores, product catalog management, smooth checkout flows, and order tracking systems.",
      icon: "store",
    },
    {
      name: "Manufacturing",
      description:
        "Internal operational dashboards, inventory tracking workflows, and clear B2B capability websites.",
      icon: "factory",
    },
    {
      name: "Startups & Small Businesses",
      description:
        "Launch-ready MVP web applications, corporate websites, and practical automation foundations built to scale.",
      icon: "rocket",
    },
  ] satisfies IndustryItem[],

  coreValues: [
    {
      title: "Innovation",
      description:
        "Applying modern engineering and practical automation to solve real business challenges thoughtfully.",
    },
    {
      title: "Integrity",
      description:
        "Communicating honestly about scope, timelines, and capabilities—never overpromising or fabricating results.",
    },
    {
      title: "Quality",
      description:
        "Focusing on clean code, refined interfaces, performance, and reliability in every deliverable.",
    },
    {
      title: "Transparency",
      description:
        "Keeping clients informed with clear documentation, open progress, and full ownership of their digital assets.",
    },
    {
      title: "Customer Focus",
      description:
        "Designing every digital experience around the people who use it and the business outcomes it supports.",
    },
    {
      title: "Continuous Learning",
      description:
        "Staying current with evolving web standards, security practices, and emerging AI capabilities.",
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
    "Mobile Application Development",
    "UI/UX Design",
    "AI Integration & Automation",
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
