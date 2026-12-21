import type { ExpertiseItem, IndustryItem, ProcessStep, WhyChooseItem, CoreValueItem } from "@/types";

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
    "SAIVORA TECHNOLOGIES is an emerging IT services and software development company helping businesses grow through modern websites, custom software, web applications, automation, and AI integration.",
  shortIntro:
    "Building modern websites, scalable web applications, custom software, and purposeful digital solutions for growing businesses.",
  // Configure via NEXT_PUBLIC_SITE_URL in .env.local / Vercel.
  // Empty string ensures unresolved placeholders are never exposed in public HTML.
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
    "Hello SAIVORA TECHNOLOGIES, I would like to discuss a project inquiry.",

  // Centralized list of supported technologies — set enabled: false to hide any item.
  expertise: [
    { name: "HTML5", category: "Frontend", enabled: true },
    { name: "CSS3", category: "Frontend", enabled: true },
    { name: "JavaScript", category: "Frontend", enabled: true },
    { name: "React.js", category: "Frontend", enabled: true },
    { name: "Next.js", category: "Frontend", enabled: true },
    { name: "Node.js", category: "Backend", enabled: true },
    { name: "Express.js", category: "Backend", enabled: true },
    { name: "PHP", category: "Backend", enabled: true },
    { name: "Python", category: "Backend", enabled: true },
    { name: "MongoDB", category: "Database", enabled: true },
    { name: "Cloud & Deployment", category: "Cloud & AI", enabled: true },
    { name: "AI Integration", category: "Cloud & AI", enabled: true },
  ] satisfies ExpertiseItem[],

  whyChooseUs: [
    {
      title: "Client-Focused Solutions",
      description:
        "Every engagement begins with understanding your business goals, audience, and operational challenges before selecting tools.",
    },
    {
      title: "Modern Technologies",
      description:
        "We build on proven, maintainable frameworks and clean architecture that stand the test of time and remain easy to evolve.",
    },
    {
      title: "Quality-Driven Development",
      description:
        "Thoughtful engineering, structured code reviews, and thorough testing ensure dependable behavior across devices and browsers.",
    },
    {
      title: "Scalable Digital Products",
      description:
        "From initial launch to future modules, our applications are structured so new features can be added cleanly as your business grows.",
    },
    {
      title: "Transparent Communication",
      description:
        "Clear milestones, honest technical recommendations, and regular updates keep you informed at every stage of delivery.",
    },
    {
      title: "Reliable Support",
      description:
        "We stay available beyond launch for updates, bug fixes, security maintenance, and continuous improvements.",
    },
  ] satisfies WhyChooseItem[],

  workingProcess: [
    {
      number: "01",
      title: "Understand Requirements",
      description:
        "We listen carefully to your business goals, target users, core workflows, and project constraints.",
    },
    {
      number: "02",
      title: "Planning & Strategy",
      description:
        "We define the sitemap, technical architecture, feature scope, and delivery milestones clearly.",
    },
    {
      number: "03",
      title: "Design & Development",
      description:
        "We craft clean user interfaces and engineer responsive, maintainable frontend and backend code.",
    },
    {
      number: "04",
      title: "Testing & Quality Check",
      description:
        "Every workflow is verified across desktop, tablet, and mobile devices for reliability, speed, and accessibility.",
    },
    {
      number: "05",
      title: "Launch & Deployment",
      description:
        "We prepare production builds, configure environment variables, and assist with deployment on your own domain and hosting.",
    },
    {
      number: "06",
      title: "Support & Maintenance",
      description:
        "Post-launch updates, performance tuning, security patches, and technical assistance keep your product healthy.",
    },
  ] satisfies ProcessStep[],

  industries: [
    {
      name: "Healthcare",
      description: "Clean informational sites, appointment booking interfaces, and patient-friendly portals.",
      icon: "heart-pulse",
    },
    {
      name: "Education",
      description: "Course websites, academic portals, and structured student management dashboards.",
      icon: "graduation-cap",
    },
    {
      name: "Retail & E-commerce",
      description: "Modern online storefronts, product catalogs, checkout flows, and order management tools.",
      icon: "store",
    },
    {
      name: "Real Estate",
      description: "Property listing websites, inquiry capture funnels, and visual showcase platforms.",
      icon: "building-2",
    },
    {
      name: "Startups",
      description: "MVP web applications, launch websites, and scalable foundations ready to iterate quickly.",
      icon: "rocket",
    },
    {
      name: "Small & Medium Businesses",
      description: "Practical business websites, internal workflow tools, and digital visibility solutions.",
      icon: "briefcase",
    },
    {
      name: "Professional Services",
      description: "Credibility-focused corporate sites and inquiry workflows for consultants and agencies.",
      icon: "layers",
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

  serviceDropdownOptions: [
    "Website Development",
    "Custom Software Development",
    "Web Application Development",
    "E-commerce Development",
    "UI/UX Design",
    "Digital Marketing",
    "AI Integration",
    "Website Maintenance",
    "Other",
  ],

  budgetOptions: [
    { group: "INR (₹)", options: ["Under ₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000"] },
    { group: "USD ($)", options: ["Under $500", "$500–$1,000", "$1,000–$5,000", "Above $5,000"] },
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
