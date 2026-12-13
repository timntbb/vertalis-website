import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  style?: CSSProperties;
};

export function Button({ href, children, variant = "primary", className = "", style }: ButtonProps) {
  // Existing section links refer to the homepage from every page template.
  const destination = href.startsWith("#") ? `/${href}` : href;
  return (
    <Link href={destination} className={`button-${variant} ${className}`} style={style}>
      {children}
    </Link>
  );
}
