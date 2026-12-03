import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-action text-fg-on-accent hover:bg-action-hover",
  secondary: "border border-border-strong bg-surface text-fg hover:bg-bg-muted",
  ghost: "text-fg-muted hover:text-fg hover:bg-bg-muted",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

type StyleProps = { variant?: Variant; size?: Size; className?: string };

export const buttonClass = ({ variant = "primary", size = "md", className }: StyleProps = {}) =>
  cn(base, variants[variant], sizes[size], className);

export function Button({ variant, size, className, ...props }: StyleProps & ComponentProps<"button">) {
  return <button className={buttonClass({ variant, size, className })} {...props} />;
}

/** Internal links use next/link; external or file links open in a new tab. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  external,
  children,
}: StyleProps & { href: string; external?: boolean; children: ReactNode }) {
  const cls = buttonClass({ variant, size, className });
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
