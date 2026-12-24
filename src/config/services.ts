import type { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    shortDescription:
      "Fast, responsive, SEO-ready corporate and business websites engineered to convert visitors into qualified inquiries.",
    fullDescription:
      "We design and build modern websites that communicate your value clearly, load rapidly across devices, and guide visitors toward meaningful business conversations. Every site ships with semantic markup, technical SEO foundations, and clean maintainability.",
    icon: "globe",
    accent: "sky",
    features: [
      "Business & corporate websites",
      "Portfolio & showcase websites",
      "Conversion-focused landing pages",
      "Responsive mobile-first layouts",
      "Technical SEO & performance foundations",
    ],
    benefits: [
      "Immediate credibility across desktop, tablet, and mobile screens",
      "Search-engine-friendly structure supporting organic discoverability",
      "Streamlined inquiry journeys built to generate genuine leads",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS"],
  },
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    shortDescription:
      "Tailored software platforms engineered around your exact operational workflows, business rules, and growth roadmap.",
    fullDescription:
      "When off-the-shelf tools force awkward workarounds, we engineer custom, database-driven software that simplifies operations, centralizes critical data, and adapts cleanly as your organization evolves.",
    icon: "code-2",
    accent: "indigo",
    features: [
      "Business management software",
      "Internal workflow & operations tools",
      "Database-driven business applications",
      "Third-party system integrations",
    ],
    benefits: [
      "Less repetitive manual effort across everyday operations",
      "Centralized, structured records for clearer decision-making",
      "Full source ownership with modular, extensible architecture",
    ],
    technologies: ["Node.js", "Express.js", "Python", "Django", "PostgreSQL", "MongoDB"],
  },
  {
    id: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    shortDescription:
      "Full-stack web apps with secure authentication, interactive dashboards, clean APIs, and role-based admin controls.",
    fullDescription:
      "We architect browser-based web applications engineered for responsiveness, security, and everyday reliability—from customer portals and SaaS workspaces to multi-role internal administration panels.",
    icon: "app-window",
    accent: "sky",
    features: [
      "Dynamic interactive web applications",
      "Analytics & operational dashboards",
      "User authentication & role permissions",
      "REST API development & integration",
      "Admin panels & data workflows",
    ],
    benefits: [
      "Instant access from any modern browser with zero installation overhead",
      "Reliable API architecture ready to connect with external tools",
      "Consistent performance built on scalable cloud infrastructure",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "MongoDB"],
  },
  {
    id: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    shortDescription:
      "Modern online storefronts with intuitive catalog browsing, responsive carts, checkout flows, and order management.",
    fullDescription:
      "We craft dependable e-commerce platforms that keep product discovery effortless and purchasing friction-free, backed by clean catalog, inventory, and order workflows your team can manage confidently.",
    icon: "shopping-bag",
    accent: "indigo",
    features: [
      "Custom online stores & catalogs",
      "Product filtering & category management",
      "Responsive shopping cart & checkout",
      "Payment gateway integration",
      "Order tracking & management workflows",
    ],
    benefits: [
      "Smooth mobile and desktop shopping experience that reduces friction",
      "Organized inventory and fulfillment visibility in one workspace",
      "Integration readiness with established payment providers",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    id: "mobile-application-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    shortDescription:
      "Intuitive, responsive mobile experiences connecting customers and field teams seamlessly with your core platform.",
    fullDescription:
      "We build mobile-first digital products and cross-platform application experiences that keep essential business services accessible in users' pockets—paired with clean APIs, secure authentication, and consistent design across iOS and Android screens.",
    icon: "smartphone",
    accent: "sky",
    features: [
      "Mobile-first product & app architecture",
      "Cross-platform app UI & backend APIs",
      "Progressive Web Apps (PWAs)",
      "Secure login & notification-ready flows",
    ],
    benefits: [
      "Reaches customers seamlessly across smartphones and tablets",
      "Shared API layer keeps web and mobile experiences synchronized",
      "Focused usability designed for on-the-go interactions",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    shortDescription:
      "Clean, user-centered interfaces, cohesive design systems, and responsive prototypes built for clarity and trust.",
    fullDescription:
      "Thoughtful design makes complex technology feel effortless. We craft clear information architecture, modern visual languages, and reusable component systems that elevate brand perception and streamline user journeys.",
    icon: "palette",
    accent: "indigo",
    features: [
      "Website & application interface design",
      "User journey & UX refinement",
      "Responsive design across breakpoints",
      "Reusable component & design systems",
    ],
    benefits: [
      "Distinctive, consistent brand presentation on every screen",
      "Reduced user confusion and smoother conversion paths",
      "Accelerated future development via structured UI patterns",
    ],
    technologies: ["Tailwind CSS", "React.js", "Design Systems"],
  },
  {
    id: "ai-integration-automation",
    title: "AI Integration & Automation",
    shortTitle: "AI & Automation",
    shortDescription:
      "Practical AI-powered features, assistants, and workflow automation integrated securely via server-side APIs.",
    fullDescription:
      "We help businesses deploy artificial intelligence where it provides measurable practical utility—intelligent inquiry assistants, automated routing, structured document handling, and streamlined backend workflows with human oversight.",
    icon: "sparkles",
    accent: "sky",
    features: [
      "AI-powered product features",
      "Chatbot & FAQ assistant integration",
      "Secure server-side AI API integration",
      "Business workflow automation",
    ],
    benefits: [
      "Quicker responses to routine customer inquiries",
      "Less time spent on repetitive manual data processing",
      "Protected credentials and controlled server-side execution",
    ],
    technologies: ["Python", "Django", "Node.js", "Next.js", "AI Integrations"],
  },
  {
    id: "website-maintenance-support",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance & Support",
    shortDescription:
      "Proactive updates, bug resolution, security hygiene, and performance optimization to keep platforms dependable.",
    fullDescription:
      "Modern software needs steady care after launch. We provide reliable technical maintenance covering dependency updates, bug fixes, Core Web Vitals optimization, and security best practices so your digital presence stays healthy.",
    icon: "shield-check",
    accent: "indigo",
    features: [
      "Routine content & platform updates",
      "Bug fixing & issue resolution",
      "Performance & loading speed tuning",
      "Security updates & dependency hygiene",
      "Ongoing technical support",
    ],
    benefits: [
      "Dependable uptime and quicker resolution when issues arise",
      "Consistent compatibility across evolving browsers and devices",
      "Long-term protection of your technology investment",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "Python"],
  },
];
