import {
  AppWindow,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  LayoutDashboard,
  Palette,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { ServiceIconName } from "@/types";

const iconMap = {
  globe: Globe,
  "code-2": Code2,
  "app-window": AppWindow,
  "shopping-bag": ShoppingBag,
  palette: Palette,
  "trending-up": TrendingUp,
  sparkles: Sparkles,
  "shield-check": ShieldCheck,
  cpu: Cpu,
  workflow: Workflow,
  "layout-dashboard": LayoutDashboard,
  rocket: Rocket,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  "building-2": Building2,
  briefcase: Briefcase,
  store: Store,
  layers: Layers,
};

interface IconProps extends LucideProps {
  name: ServiceIconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = iconMap[name] ?? Globe;
  return <Component aria-hidden="true" {...props} />;
}
