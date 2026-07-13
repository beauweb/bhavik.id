"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** max tilt in degrees */
  max?: number;
  /** show a moving glare highlight */
  glare?: boolean;
};

/**
 * 3D perspective tilt that follows the pointer, with an optional glare
 * sweep. Pure rAF + transforms — no library. Inert on touch devices
 * and under reduced motion.
 */
export default function TiltCard({
  children,
  className,
  max = 7,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let hovering = false;

    const loop = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      el.style.transform = `perspective(900px) rotateX(${curY}deg) rotateY(${curX}deg)`;
      if (hovering || Math.abs(curX) > 0.05 || Math.abs(curY) > 0.05) {
        raf = requestAnimationFrame(loop);
      } else {
        el.style.transform = "";
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width; // 0..1
      const py = (e.clientY - r.top) / r.height;
      targetX = (px - 0.5) * 2 * max;
      targetY = -(py - 0.5) * 2 * max;
      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(320px circle at ${px * 100}% ${py * 100}%, rgba(232,237,246,0.08), transparent 60%)`;
        glareRef.current.style.opacity = "1";
      }
      if (!hovering) {
        hovering = true;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    };

    const onLeave = () => {
      hovering = false;
      targetX = 0;
      targetY = 0;
      if (glareRef.current) glareRef.current.style.opacity = "0";
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [enabled, max]);

  return (
    <div
      ref={ref}
      className={cn("relative will-change-transform", className)}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
    </div>
  );
}
