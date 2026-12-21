import type { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    shortDescription:
      "Fast, responsive, and SEO-friendly business websites tailored to represent your brand credibly online.",
    fullDescription:
      "We design and engineer modern websites that communicate your value clearly, load rapidly on every device, and guide visitors toward meaningful inquiries. Every site is built with clean semantic markup, structured SEO foundations, and responsive layouts.",
    icon: "globe",
    accent: "teal",
    features: [
      "Business websites",
      "Corporate websites",
      "Portfolio websites",
      "Landing pages",
      "Responsive website development",
    ],
    benefits: [
      "Strong first impression across desktop, tablet, and mobile devices",
      "Search-engine-friendly structure to support organic visibility",
      "Clear inquiry paths designed to turn visitors into business leads",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js"],
  },
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    shortDescription:
      "Purpose-built software applications crafted around your exact business processes and operational goals.",
    fullDescription:
      "Off-the-shelf tools do not fit every workflow. We develop custom, database-driven software that streamlines daily operations, reduces manual friction, and gives your team a reliable system built specifically for how you work.",
    icon: "code-2",
    accent: "blue",
    features: [
      "Business management software",
      "Custom business applications",
      "Workflow solutions",
      "Database-driven applications",
    ],
    benefits: [
      "Streamlined internal processes with fewer repetitive manual steps",
      "Centralized operational data for clearer visibility and decisions",
      "Maintainable codebase ready to evolve as your requirements expand",
    ],
    technologies: ["Node.js", "Express.js", "Python", "PHP", "MongoDB"],
  },
  {
    id: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    shortDescription:
      "Interactive, scalable web applications with secure authentication, dashboards, APIs, and admin controls.",
    fullDescription:
      "We architect full-stack web applications designed for everyday reliability and smooth user interaction. From customer-facing portals to role-based internal dashboards, each application balances performance, security, and maintainability.",
    icon: "app-window",
    accent: "purple",
    features: [
      "Dynamic web applications",
      "Dashboard development",
      "User authentication",
      "API integration",
      "Admin panels",
    ],
    benefits: [
      "Accessible from any modern browser without complex local installation",
      "Structured APIs that connect smoothly with third-party business tools",
      "Clean role-based workflows that simplify management tasks",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    shortDescription:
      "Modern online stores featuring intuitive product browsing, carts, checkout flows, and order management.",
    fullDescription:
      "We build dependable e-commerce experiences that make discovering products and completing purchases straightforward. Back-office catalog and order workflows are structured so your team can manage inventory and fulfillment smoothly.",
    icon: "shopping-bag",
    accent: "teal",
    features: [
      "Online stores",
      "Product management",
      "Shopping cart",
      "Payment gateway integration",
      "Order management",
    ],
    benefits: [
      "Frictionless shopping experience built for mobile and desktop buyers",
      "Organized product catalog, categories, and order tracking",
      "Secure integration with established third-party payment gateways",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "MongoDB", "Cloud & Deployment"],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    shortDescription:
      "Clean, user-centered interfaces and cohesive design systems that elevate usability and brand trust.",
    fullDescription:
      "Good design removes confusion and makes technology feel effortless. We plan clear information architecture, craft consistent visual systems, and deliver responsive interfaces that look sharp and guide users intuitively.",
    icon: "palette",
    accent: "purple",
    features: [
      "Website interface design",
      "User experience improvement",
      "Responsive layouts",
      "Modern design systems",
    ],
    benefits: [
      "Consistent brand presentation across every page and screen size",
      "Improved usability that reduces visitor drop-off and friction",
      "Reusable component patterns that speed up future development",
    ],
    technologies: ["HTML5", "CSS3", "React.js", "Design Systems"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    shortDescription:
      "Practical SEO, content visibility, and paid campaign support to help potential clients find your business.",
    fullDescription:
      "A strong digital product performs best when the right audience can discover it. We support businesses with technical and on-page SEO, social media marketing, and targeted advertising strategies focused on genuine visibility and inquiries.",
    icon: "trending-up",
    accent: "blue",
    features: [
      "Search Engine Optimization (SEO)",
      "Social media marketing",
      "Google Ads",
      "Meta Ads",
      "Online brand visibility",
    ],
    benefits: [
      "Stronger discoverability in search engines and social channels",
      "Targeted outreach aligned with your core services and audience",
      "Measurable campaign tracking so budgets are guided by real data",
    ],
    technologies: ["SEO Foundations", "Analytics Setup", "Search Console", "Ad Campaigns"],
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    shortTitle: "AI Integration",
    shortDescription:
      "Practical AI-powered features, assistants, and workflow automation integrated securely into your systems.",
    fullDescription:
      "We help businesses adopt artificial intelligence where it delivers genuine practical value—such as automated inquiry assistance, structured content processing, smart search, and streamlined internal workflows using reliable AI APIs.",
    icon: "sparkles",
    accent: "purple",
    features: [
      "AI-powered business features",
      "Chatbot integration",
      "AI API integration",
      "Workflow automation",
    ],
    benefits: [
      "Faster responses to common customer questions and routine inquiries",
      "Reduced time spent on repetitive text handling and manual routing",
      "Modular AI integrations designed with security and human oversight",
    ],
    technologies: ["Python", "Node.js", "Next.js", "AI Integration"],
  },
  {
    id: "website-maintenance-support",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance & Support",
    shortDescription:
      "Ongoing updates, bug fixes, security maintenance, and performance optimization to keep systems dependable.",
    fullDescription:
      "Digital products require continuous care after launch. We provide structured maintenance support covering technical updates, bug resolution, speed optimization, and security hygiene so your website remains reliable and up to date.",
    icon: "shield-check",
    accent: "teal",
    features: [
      "Website updates",
      "Bug fixing",
      "Performance improvements",
      "Security updates",
      "Technical maintenance",
    ],
    benefits: [
      "Reduced downtime and faster resolution when technical issues arise",
      "Consistent performance and compatibility with modern browsers",
      "Peace of mind knowing your site dependencies stay maintained",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "Cloud & Deployment"],
  },
];
