import type { ProductItem } from "@/types";

// Genuine SAIVORA SaaS products only.
// Never add fictional product names, fabricated user counts, or fake availability claims.
// Populate this array as official products enter "Coming Soon", "In Development", or "Available" stages.
export const productsData: ProductItem[] = [];

export const productStatusLegend = [
  {
    status: "Available" as const,
    description: "Production-ready SaaS tools open for business adoption.",
    tone: "sky" as const,
  },
  {
    status: "In Development" as const,
    description: "Active internal builds currently undergoing engineering and testing.",
    tone: "indigo" as const,
  },
  {
    status: "Coming Soon" as const,
    description: "Upcoming software products currently in discovery and design.",
    tone: "muted" as const,
  },
];
