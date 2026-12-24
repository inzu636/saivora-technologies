import type { NavItem } from "@/types";

export const mainNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Industries", href: "/#industries" },
  { label: "Products", href: "/#products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/#products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export const footerServiceLinks: NavItem[] = [
  { label: "Website Development", href: "/services#website-development" },
  { label: "Custom Software", href: "/services#custom-software-development" },
  { label: "Web Applications", href: "/services#web-application-development" },
  { label: "Mobile Applications", href: "/services#mobile-application-development" },
  { label: "AI & Automation", href: "/services#ai-integration-automation" },
];

export const footerIndustryLinks: NavItem[] = [
  { label: "Hospitality", href: "/#industries" },
  { label: "Healthcare", href: "/#industries" },
  { label: "Education", href: "/#industries" },
  { label: "Real Estate", href: "/#industries" },
  { label: "Retail & E-commerce", href: "/#industries" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];
