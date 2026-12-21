import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light" | "mark";
  className?: string;
  priority?: boolean;
}

export function Logo({ variant = "dark", className, priority = false }: LogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src="/logo/saivora-mark.svg"
        alt="SAIVORA TECHNOLOGIES"
        width={40}
        height={40}
        priority={priority}
        className={cn("h-9 w-9 shrink-0", className)}
      />
    );
  }

  const src =
    variant === "light" ? "/logo/saivora-logo-light.svg" : "/logo/saivora-logo-dark.svg";

  return (
    <Image
      src={src}
      alt="SAIVORA TECHNOLOGIES"
      width={220}
      height={44}
      priority={priority}
      className={cn("h-9 w-auto shrink-0 sm:h-10", className)}
    />
  );
}
