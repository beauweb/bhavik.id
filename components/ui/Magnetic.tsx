"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";
import { clamp, cn } from "@/lib/utils";

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
  /** pull strength: 0..1 */
  strength?: number;
};

/**
 * Wraps a CTA so it leans toward the cursor within its own bounds.
 * Disabled on touch devices and for reduced-motion users.
 */
export default function Magnetic({
  children,
  className,
  strength = 0.35,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.3 });
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.3 });

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches && !reduced);
  }, [reduced]);

  function onMove(e: React.PointerEvent) {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(clamp(dx * strength, -14, 14));
    y.set(clamp(dy * strength, -14, 14));
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={enabled ? { x, y } : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor="hover"
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}
