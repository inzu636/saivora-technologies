import type { PortfolioProject, ProjectCategory } from "@/types";

export const projectCategories: ProjectCategory[] = [
  "All Projects",
  "Websites",
  "Web Applications",
  "E-commerce",
  "Custom Software",
  "Other Digital Solutions",
];

// Clearly labelled demonstration concepts only.
// Never present concept projects as completed client work.
// When real client projects are available, update this file and set liveUrl only to verified URLs.
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "corporate-business-website-concept",
    title: "Corporate Business Website",
    category: "Websites",
    label: "CONCEPT PROJECT",
    shortDescription:
      "A modern multi-page corporate website concept designed for clarity, credibility, and structured lead generation.",
    overview:
      "Fictional demonstration concept showcasing how a service-based company can structure its homepage, capability pages, trust-focused storytelling, and inquiry capture workflow in a clean international layout.",
    features: [
      "Responsive navigation with mobile drawer and sticky header",
      "Structured service showcase and clear call-to-action flow",
      "SEO-ready page hierarchy and Open Graph metadata",
      "Validated inquiry form layout with accessible controls",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    visualTheme: "corporate",
    accent: "sky",
  },
  {
    id: "ecommerce-shopping-platform-concept",
    title: "E-commerce Shopping Platform",
    category: "E-commerce",
    label: "DEMO PROJECT",
    shortDescription:
      "An online storefront concept highlighting intuitive product discovery, cart interaction, and clean order flows.",
    overview:
      "Fictional demonstration concept illustrating a modern retail storefront interface with category filtering, clear product cards, responsive cart summary, and a streamlined checkout architecture ready for payment gateway integration.",
    features: [
      "Category navigation and quick product filtering interface",
      "Clean product detail layout with responsive image gallery",
      "Interactive cart summary with quantity adjustments",
      "Structured architecture prepared for payment gateway integration",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "MongoDB"],
    visualTheme: "ecommerce",
    accent: "indigo",
  },
  {
    id: "healthcare-appointment-platform-concept",
    title: "Healthcare Appointment Platform",
    category: "Web Applications",
    label: "CONCEPT PROJECT",
    shortDescription:
      "A calm, accessible appointment scheduling web app concept designed for clinics and modern healthcare practices.",
    overview:
      "Fictional demonstration concept focused on straightforward navigation, doctor/department directory views, and an easy appointment request workflow built with accessibility and mobile usability in mind. Does not imply medical compliance certifications.",
    features: [
      "Department and specialist browsing cards",
      "Step-by-step appointment request interface",
      "Mobile-first readability and high-contrast typography",
      "Clear confirmation states and accessible form validation",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "Node.js"],
    visualTheme: "healthcare",
    accent: "sky",
  },
  {
    id: "education-management-dashboard-concept",
    title: "Education Management Dashboard",
    category: "Web Applications",
    label: "DEMO PROJECT",
    shortDescription:
      "An academic workspace dashboard concept organizing courses, schedules, student records, and notices in one view.",
    overview:
      "Fictional demonstration concept showing how educational institutions or training centers can organize classes, attendance summaries, learning resources, and administrative workflows in a structured web dashboard.",
    features: [
      "Sidebar-driven responsive dashboard navigation",
      "Structured course and schedule overview modules",
      "Searchable student and batch directory layout",
      "Clean summary cards and status indicators",
    ],
    technologies: ["Next.js", "Express.js", "MongoDB", "Tailwind CSS"],
    visualTheme: "education",
    accent: "indigo",
  },
  {
    id: "real-estate-website-concept",
    title: "Real Estate Website",
    category: "Websites",
    label: "CONCEPT PROJECT",
    shortDescription:
      "A property showcase website concept combining refined visual listings, smart filters, and direct inquiry flows.",
    overview:
      "Fictional demonstration concept crafted for real estate teams to showcase residential or commercial listings clearly, help visitors filter by location or property type, and submit viewing inquiries effortlessly.",
    features: [
      "Property listing grid with category and status tags",
      "Clean filter bar UI for location, budget, and property type",
      "Focused property detail preview with inquiry CTA",
      "Responsive layout tailored for mobile property browsing",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Lucide React"],
    visualTheme: "realestate",
    accent: "indigo",
  },
  {
    id: "business-management-application-concept",
    title: "Business Management Application",
    category: "Custom Software",
    label: "DEMO PROJECT",
    shortDescription:
      "A modular operations software concept built to streamline tasks, client inquiries, and workflow tracking.",
    overview:
      "Fictional demonstration concept highlighting how small and medium businesses can replace scattered spreadsheets with a unified, browser-based operations system covering task boards, inquiry tracking, and structured status reporting.",
    features: [
      "Unified overview of active tasks and operational items",
      "Inquiry pipeline stages with structured status labels",
      "Clean filter controls and quick-view detail panels",
      "Modular architecture suitable for future authentication & roles",
    ],
    technologies: ["Node.js", "Express.js", "React.js", "MongoDB"],
    visualTheme: "management",
    accent: "indigo",
  },
];
