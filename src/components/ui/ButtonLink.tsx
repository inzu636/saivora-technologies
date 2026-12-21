import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline-dark" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-teal text-navy-deep hover:bg-[#19c4b9] shadow-[0_8px_24px_-10px_rgba(18,175,165,0.65)]",
  secondary:
    "bg-navy text-pearl hover:bg-navy-light shadow-[0_8px_20px_-12px_rgba(20,36,58,0.6)]",
  "outline-dark":
    "border border-white/25 bg-white/5 text-white hover:bg-white/12 hover:border-white/40",
  "outline-light":
    "border border-border-soft bg-pearl text-ink hover:border-teal/60 hover:bg-surface",
  ghost: "text-ink hover:text-blue",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external = false,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
