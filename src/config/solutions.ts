import type { SolutionItem } from "@/types";

export const solutionsData: SolutionItem[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    subtitle: "Establish a credible, modern online presence",
    problem:
      "Many growing businesses lose trust before a conversation even starts because their website looks outdated, loads slowly on mobile, or fails to explain their services clearly.",
    solution:
      "We build structured, responsive, and brand-aligned websites with clear messaging, intuitive navigation, fast page loads, and direct inquiry flows tailored to your audience.",
    features: [
      "Responsive layouts for mobile, tablet, and desktop",
      "Clear service positioning and conversion-focused CTAs",
      "SEO-friendly metadata, headings, sitemap, and robots configuration",
      "Working contact forms and optional WhatsApp integration",
    ],
    benefits: [
      "Presents a polished and trustworthy brand image internationally",
      "Makes it effortless for prospects to understand what you offer",
      "Supports ongoing organic search visibility and lead capture",
    ],
    icon: "globe",
    accent: "sky",
    relatedService: "Website Development",
  },
  {
    id: "business-automation",
    title: "Business Automation",
    subtitle: "Reduce repetitive manual effort across daily workflows",
    problem:
      "Teams often spend hours copying data between spreadsheets, manually routing inquiries, or sending repetitive status updates—leading to delays and avoidable errors.",
    solution:
      "We design lightweight digital workflows and API integrations that connect your forms, notifications, and operational tools so routine tasks run consistently with less manual effort.",
    features: [
      "Automated inquiry validation, formatting, and email routing",
      "Custom API connectors between internal tools and web services",
      "Structured notifications and status-based triggers",
      "Validation rules to keep incoming data clean and usable",
    ],
    benefits: [
      "Frees staff time for higher-value customer and strategic work",
      "Improves response speed and consistency across routine tasks",
      "Lowers the risk of manual copy-paste mistakes",
    ],
    icon: "workflow",
    accent: "indigo",
    relatedService: "Custom Software Development",
  },
  {
    id: "business-management-systems",
    title: "Business Management Systems",
    subtitle: "Centralized dashboards and operational software",
    problem:
      "When operational records live across scattered files and messaging threads, managers struggle to track progress, manage records, or keep teams aligned.",
    solution:
      "We create custom management dashboards and browser-based applications tailored to your exact data model, roles, and reporting needs.",
    features: [
      "Role-based access and structured admin interfaces",
      "Searchable records, filters, and organized data views",
      "Clean summary dashboards for day-to-day tracking",
      "Scalable backend architecture prepared for future modules",
    ],
    benefits: [
      "Single organized workspace for your team's core operations",
      "Faster access to accurate, up-to-date operational information",
      "Tailored workflows without paying for bloated unused features",
    ],
    icon: "layout-dashboard",
    accent: "indigo",
    relatedService: "Custom Software Development",
  },
  {
    id: "ecommerce-solutions",
    title: "E-commerce Solutions",
    subtitle: "Online storefronts built for smooth buying and management",
    problem:
      "Selling products manually through chat messages or inflexible store templates limits discoverability, complicates inventory tracking, and slows down order processing.",
    solution:
      "We develop responsive online stores featuring structured catalogs, smooth cart and checkout flows, payment gateway integration, and organized order management.",
    features: [
      "Category-based product catalogs with clear filtering",
      "Mobile-friendly cart and streamlined checkout experience",
      "Integration with established payment gateway providers",
      "Order tracking and manageable product workflows",
    ],
    benefits: [
      "Enables customers to browse and order conveniently anytime",
      "Organizes product data and order status in one place",
      "Creates a foundation ready for promotions and catalog growth",
    ],
    icon: "shopping-bag",
    accent: "sky",
    relatedService: "E-commerce Development",
  },
  {
    id: "custom-web-applications",
    title: "Custom Web Applications",
    subtitle: "Interactive digital products engineered around unique needs",
    problem:
      "Standard website builders cannot support complex interactive flows, authenticated user portals, multi-step business logic, or specialized third-party integrations.",
    solution:
      "Using modern full-stack technologies, we engineer custom web applications with secure server-side logic, clean API design, and responsive interfaces built for real-world usage.",
    features: [
      "Custom user journeys and interactive client-side interfaces",
      "Secure server-side validation and API route architecture",
      "User authentication and protected application flows",
      "Modular component design for maintainable growth",
    ],
    benefits: [
      "Turns unique service concepts into usable digital products",
      "Delivers fast, consistent experiences across modern browsers",
      "Retains full code ownership and architectural flexibility",
    ],
    icon: "app-window",
    accent: "indigo",
    relatedService: "Web Application Development",
  },
  {
    id: "ai-powered-solutions",
    title: "AI-Powered Solutions",
    subtitle: "Practical AI integration focused on real utility",
    problem:
      "Businesses want to leverage modern AI tools safely, but often face disconnected experiments that lack clear workflows, validation, or integration into existing systems.",
    solution:
      "We integrate targeted AI capabilities—such as smart inquiry assistants, document/text assistance, and automated classification—directly into web applications via secure backend APIs.",
    features: [
      "Context-aware chatbot and FAQ assistant integration",
      "Server-side AI API integration with protected credentials",
      "Automated summarization, tagging, and routing workflows",
      "Human-reviewable outputs and safe fallback handling",
    ],
    benefits: [
      "Supports quicker customer responses for common queries",
      "Streamlines repetitive information processing tasks",
      "Keeps API keys and business data handled securely server-side",
    ],
    icon: "sparkles",
    accent: "indigo",
    relatedService: "AI Integration",
  },
  {
    id: "digital-growth-solutions",
    title: "Digital Growth Solutions",
    subtitle: "Technical visibility, SEO, and online outreach support",
    problem:
      "Even a well-built website can remain invisible without proper search engine fundamentals, performance optimization, and targeted outreach to the right audience.",
    solution:
      "We combine technical site optimization, clean SEO foundations, analytics readiness, and digital marketing support to help businesses strengthen their online reach responsibly.",
    features: [
      "Technical SEO, structured metadata, and Core Web Vitals focus",
      "Landing page clarity tailored for Google Ads and Meta Ads",
      "Social media marketing and content visibility planning",
      "Analytics and Search Console readiness when configured",
    ],
    benefits: [
      "Builds stronger long-term discoverability in organic search",
      "Improves clarity and alignment between ads and landing pages",
      "Supports informed decisions using clean measurement setup",
    ],
    icon: "trending-up",
    accent: "sky",
    relatedService: "Digital Marketing",
  },
];
