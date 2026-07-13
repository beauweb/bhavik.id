"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

type SpotProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

/**
 * Feeds --mx/--my to the `.spot` CSS gradient so a soft cyan light
 * follows the cursor inside the card. Costs one style write per move.
 */
export default function Spot({ children, className, ...rest }: SpotProps) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className={cn("spot", className)}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
