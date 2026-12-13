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
  return (
    <Link href={href} className={`button-${variant} ${className}`} style={style}>
      {children}
    </Link>
  );
}
