import type { ServiceItem, ServiceSlug } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "website-development",
    href: "/services/website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    eyebrow: "Web Engineering",
    shortDescription:
      "Fast, responsive, SEO-ready corporate and business websites engineered to represent your brand credibly and convert visitors into inquiries.",
    fullDescription:
      "We design and engineer modern multi-page websites that communicate your services clearly, load rapidly on mobile and desktop, and guide prospects naturally toward reaching out.",
    icon: "globe",
    accent: "sky",
    features: [
      "Corporate & business websites",
      "Multi-page service & industry sites",
      "Conversion-focused landing pages",
      "Mobile-first responsive layouts",
      "Technical SEO & Core Web Vitals",
    ],
    benefits: [
      "Strong credibility across desktop, tablet, and smartphone screens",
      "Clean semantic structure built for organic search discoverability",
      "Streamlined inquiry paths designed to generate genuine leads",
    ],
    deliverables: [
      "Responsive Next.js / React codebase",
      "SEO metadata, sitemap.xml & robots.txt",
      "Validated inquiry form integration",
      "Production deployment & HTTPS check",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS"],
  },
  {
    id: "custom-software",
    href: "/services/custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    eyebrow: "Tailored Systems",
    shortDescription:
      "Purpose-built software systems engineered around your exact operational workflows, business rules, and long-term roadmap.",
    fullDescription:
      "When generic software forces awkward spreadsheets and manual workarounds, we build tailored, database-driven systems that centralize records and simplify everyday operations.",
    icon: "code-2",
    accent: "indigo",
    features: [
      "Business operations software",
      "Internal workflow & tracking systems",
      "Database-driven applications",
      "Third-party API & tool integrations",
    ],
    benefits: [
      "Eliminates repetitive manual steps across teams",
      "Centralized, structured operational data for clearer decisions",
      "Full source ownership with modular, extensible architecture",
    ],
    deliverables: [
      "System architecture & data schema",
      "Backend API & validation layer",
      "Structured admin & workflow UI",
      "Documentation & deployment handover",
    ],
    technologies: ["Node.js", "Express.js", "Python", "Django", "PostgreSQL", "MongoDB"],
  },
  {
    id: "web-app-development",
    href: "/services/web-app-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    eyebrow: "Full-Stack Platforms",
    shortDescription:
      "Interactive, scalable web applications with secure authentication, real-time dashboards, structured APIs, and role-based admin controls.",
    fullDescription:
      "We architect browser-based web applications engineered for dependability and smooth interaction—from customer portals and SaaS tools to multi-role internal management workspaces.",
    icon: "app-window",
    accent: "sky",
    features: [
      "Interactive browser-based applications",
      "Analytics & operational dashboards",
      "User authentication & role permissions",
      "REST API design & integration",
      "Admin panels & reporting views",
    ],
    benefits: [
      "Accessible from any modern browser without installation overhead",
      "Structured API layer connects cleanly with external business tools",
      "Scalable foundation ready for future modules and users",
    ],
    deliverables: [
      "Component-driven frontend app",
      "Authenticated API & database layer",
      "Role-aware dashboard interfaces",
      "Responsive QA across breakpoints",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "MongoDB"],
  },
  {
    id: "ecommerce",
    href: "/services/ecommerce",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    eyebrow: "Online Commerce",
    shortDescription:
      "Modern online stores featuring intuitive product discovery, responsive carts, secure payment integration, and order management.",
    fullDescription:
      "We develop streamlined e-commerce experiences built to make browsing effortless and checkout straightforward—paired with organized product catalog and fulfillment workflows for your team.",
    icon: "shopping-bag",
    accent: "indigo",
    features: [
      "Custom online storefronts",
      "Category filtering & product search",
      "Responsive cart & checkout flows",
      "Payment gateway integration",
      "Order & inventory management",
    ],
    benefits: [
      "Frictionless mobile and desktop shopping experience",
      "Organized catalog, pricing, and order tracking in one workspace",
      "Integration-ready architecture for established payment providers",
    ],
    deliverables: [
      "Responsive storefront & product pages",
      "Cart & checkout workflow",
      "Payment gateway integration hooks",
      "Order management backend",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    id: "mobile-app-development",
    href: "/services/mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    eyebrow: "Mobile Experiences",
    shortDescription:
      "Intuitive mobile applications and Progressive Web Apps connecting customers and teams seamlessly with your core digital platform.",
    fullDescription:
      "We craft mobile-first application experiences that keep essential business services fast, readable, and accessible on Android and iOS devices—powered by shared backend APIs.",
    icon: "smartphone",
    accent: "sky",
    features: [
      "Mobile-first product architecture",
      "Cross-platform app UI & backend APIs",
      "Progressive Web Apps (PWAs)",
      "Secure login & notification-ready flows",
    ],
    benefits: [
      "Delivers smooth usability on both Android and iPhone screens",
      "Shared API layer keeps web and mobile experiences synchronized",
      "Focused interactions designed for on-the-go users",
    ],
    deliverables: [
      "Mobile-optimized UI screens",
      "Shared REST API endpoints",
      "Authentication & state management",
      "Cross-device responsiveness testing",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    id: "ui-ux-design",
    href: "/services/ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    eyebrow: "Product Design",
    shortDescription:
      "Clean, user-centered interfaces, cohesive design systems, and responsive layouts built for clarity, accessibility, and brand trust.",
    fullDescription:
      "Great design makes complex software feel effortless. We craft clear visual hierarchy, modern dark/light systems, and reusable component libraries that elevate trust and conversion.",
    icon: "palette",
    accent: "indigo",
    features: [
      "Website & dashboard interface design",
      "User journey & UX refinement",
      "Responsive layout architecture",
      "Reusable design systems & tokens",
    ],
    benefits: [
      "Consistent, established visual identity across every page",
      "Reduced user confusion and smoother conversion paths",
      "Faster feature delivery through reusable design tokens",
    ],
    deliverables: [
      "Design tokens (colors, type, spacing)",
      "Reusable UI component specs",
      "Page layout wireframes & polish",
      "Accessibility & contrast review",
    ],
    technologies: ["Tailwind CSS", "React.js", "Design Systems"],
  },
  {
    id: "ai-automation",
    href: "/services/ai-automation",
    title: "AI & Automation",
    shortTitle: "AI & Automation",
    eyebrow: "Intelligent Workflows",
    shortDescription:
      "Practical AI-powered features, assistants, and workflow automation integrated securely through server-side APIs.",
    fullDescription:
      "We help businesses adopt AI and automation where they create real operational relief—automated inquiry handling, smart text workflows, API orchestration, and human-reviewable outputs.",
    icon: "sparkles",
    accent: "sky",
    features: [
      "AI-powered product features",
      "Chatbot & FAQ assistant integration",
      "Secure server-side AI API integration",
      "Automated workflow & notification pipelines",
    ],
    benefits: [
      "Faster responses to common customer questions and inquiries",
      "Reduced time spent on repetitive manual routing and formatting",
      "API credentials protected strictly on the server side",
    ],
    deliverables: [
      "Server-side AI/API integration layer",
      "Input validation & safe fallbacks",
      "Automated email/webhook routing",
      "Rate-limiting & security safeguards",
    ],
    technologies: ["Python", "Django", "Node.js", "Next.js", "AI Integrations"],
  },
];

export function getServiceById(id: ServiceSlug): ServiceItem {
  return servicesData.find((s) => s.id === id) ?? servicesData[0];
}
