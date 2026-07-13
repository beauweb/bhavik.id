"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** final value */
  to: number;
  /** rendered after the number, e.g. "+" */
  suffix?: string;
  /** left-pad with zeros to this width, e.g. 2 → "07" */
  pad?: number;
  duration?: number;
  className?: string;
};

/**
 * Counts from 0 to `to` the first time it enters the viewport.
 * Renders the final value immediately under reduced motion.
 */
export default function CountUp({
  to,
  suffix = "",
  pad = 0,
  duration = 1200,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(to);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
          setValue(Math.round(eased * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const text = pad > 0 ? String(value).padStart(pad, "0") : String(value);

  return (
    <span ref={ref} className={className}>
      {text}
      {suffix}
    </span>
  );
}
