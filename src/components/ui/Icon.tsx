import {
  AppWindow,
  Boxes,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Database,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Hotel,
  Layers,
  LayoutDashboard,
  Palette,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Terminal,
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
  smartphone: Smartphone,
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
  hotel: Hotel,
  factory: Factory,
  database: Database,
  terminal: Terminal,
  boxes: Boxes,
};

interface IconProps extends LucideProps {
  name: ServiceIconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = iconMap[name] ?? Globe;
  return <Component aria-hidden="true" {...props} />;
}
