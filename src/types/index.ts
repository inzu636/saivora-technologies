export type ServiceId =
  | "website-development"
  | "custom-software-development"
  | "web-application-development"
  | "ecommerce-development"
  | "ui-ux-design"
  | "digital-marketing"
  | "ai-integration"
  | "website-maintenance-support";

export type ServiceIconName =
  | "globe"
  | "code-2"
  | "app-window"
  | "shopping-bag"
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
  | "layers";

export interface ServiceItem {
  id: ServiceId;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  icon: ServiceIconName;
  features: string[];
  benefits: string[];
  technologies: string[];
  accent: "teal" | "blue" | "purple";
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
  accent: "teal" | "blue" | "purple";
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
  accent: "teal" | "blue" | "purple";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ExpertiseItem {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Cloud & AI";
  enabled: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface IndustryItem {
  name: string;
  description: string;
  icon: ServiceIconName;
}

export interface CoreValueItem {
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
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
