"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-6 py-3 font-mono text-[13px] uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-none";

const variants = {
  primary:
    "bg-cyan text-bg font-semibold shadow-glow-cyan hover:shadow-[0_0_44px_rgba(65,232,255,0.45)] hover:brightness-110 active:scale-[0.98]",
  ghost:
    "border border-line text-ink hover:border-cyan/60 hover:text-cyan hover:bg-cyan/5 active:scale-[0.98]",
} as const;

type Variant = keyof typeof variants;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
};

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return <a className={cn(base, variants[variant], className)} {...props} />;
}
