import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";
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
    "bg-accent text-white hover:bg-accent-hover shadow-[0_0_0_1px_rgba(99,102,241,0.5),0_10px_28px_-10px_rgba(99,102,241,0.7)] hover:shadow-[0_0_0_1px_rgba(129,140,248,0.65),0_14px_34px_-10px_rgba(99,102,241,0.85)]",
  secondary:
    "bg-bg-card text-ink-light border border-[rgba(148,163,184,0.22)] hover:border-sky/50 hover:bg-bg-elevated",
  outline:
    "border border-[rgba(148,163,184,0.22)] bg-white/[0.02] text-ink-light hover:border-accent/55 hover:bg-white/[0.06]",
  ghost: "text-ink-muted hover:text-ink-light",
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
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium tracking-[-0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky",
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
