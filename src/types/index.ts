export type ServiceSlug =
  | "website-development"
  | "custom-software"
  | "web-app-development"
  | "ecommerce"
  | "mobile-app-development"
  | "ui-ux-design"
  | "ai-automation";

export type ServiceIconName =
  | "globe"
  | "code-2"
  | "app-window"
  | "shopping-bag"
  | "smartphone"
  | "palette"
  | "trending-up"
  | "sparkles"
  | "shield-check"
  | "cpu"
  | "workflow"
  | "layout-dashboard"
  | "rocket"
  | "heart-pulse"
  | "graduation-cap"
  | "building-2"
  | "briefcase"
  | "store"
  | "layers"
  | "hotel"
  | "factory"
  | "database"
  | "terminal"
  | "boxes";

export interface ServiceItem {
  id: ServiceSlug;
  href: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  shortDescription: string;
  fullDescription: string;
  icon: ServiceIconName;
  features: string[];
  benefits: string[];
  deliverables: string[];
  technologies: string[];
  accent: "indigo" | "sky";
}

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  features: string[];
  benefits: string[];
  icon: ServiceIconName;
  accent: "indigo" | "sky";
  relatedService: string;
}

export type ProjectCategory =
  | "All Projects"
  | "Websites"
  | "Web Applications"
  | "E-commerce"
  | "Custom Software"
  | "Other Digital Solutions";

export type ProjectVisualTheme =
  | "corporate"
  | "ecommerce"
  | "healthcare"
  | "education"
  | "realestate"
  | "management";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All Projects">;
  label: "CONCEPT PROJECT" | "DEMO PROJECT";
  shortDescription: string;
  overview: string;
  features: string[];
  technologies: string[];
  visualTheme: ProjectVisualTheme;
  liveUrl?: string; // Only populate when an actual working URL exists
  accent: "indigo" | "sky";
}

export type ProductStatus = "Available" | "In Development" | "Coming Soon";

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  category: string;
  highlights: string[];
  ctaHref?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ExpertiseItem {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Styling & AI";
  enabled: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface IndustryItem {
  name: string;
  description: string;
  solutions: string[];
  icon: ServiceIconName;
}

export interface CoreValueItem {
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  tag: string;
}

export interface ContactSubmission {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  service: string;
  budget?: string;
  message: string;
  website?: string; // honeypot
}

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
}
