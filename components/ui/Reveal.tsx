"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** stagger offset in seconds */
  delay?: number;
  /** render as a different element */
  as?: "div" | "section" | "li" | "span";
  y?: number;
};

/**
 * Standard entrance used across every section: rise + fade, once,
 * triggered slightly before the element hits the viewport center.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  y = 28,
}: RevealProps) {
  const reduced = useReducedMotion();
  const M = motion[as];

  return (
    <M
      className={cn(className)}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}
