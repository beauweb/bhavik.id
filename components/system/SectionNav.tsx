"use client";

import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "@/lib/data/profile";
import { cn, scrollToId } from "@/lib/utils";

/**
 * Fixed dots on the right edge — visible on ALL breakpoints.
 * On mobile/tablet: compact dots, active + next section labels always shown
 * (no hover on touch devices). On desktop (lg+): all labels appear on hover,
 * active label always visible.
 */
export default function SectionNav() {
  const [active, setActive] = useState<SectionId>("hero");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as SectionId);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const activeIdx = SECTIONS.findIndex((s) => s.id === active);
  const nextIdx = activeIdx + 1 < SECTIONS.length ? activeIdx + 1 : -1;

  return (
    <nav
      aria-label="Sections"
      className="fixed right-3 top-1/2 z-[75] -translate-y-1/2 sm:right-4 lg:right-6"
    >
      <ul className="flex flex-col items-end gap-3 lg:gap-4">
        {SECTIONS.map((s, i) => {
          const isActive = active === s.id;
          const isNext = i === nextIdx;
          return (
            <li key={s.id}>
              <button
                onClick={() => scrollToId(s.id)}
                data-cursor="hover"
                aria-label={`${s.num} — ${s.label}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-2 py-0.5 lg:gap-3"
              >
                {/* label: on mobile/tablet show for active + next, on lg+ show on hover too */}
                <span
                  className={cn(
                    "font-mono text-[9px] uppercase tracking-[0.16em] transition-all duration-300 sm:text-[10px] lg:tracking-[0.2em]",
                    isActive
                      ? "translate-x-0 text-cyan opacity-100"
                      : isNext
                        ? "translate-x-0 text-mute/70 opacity-100 lg:text-mute"
                        : "translate-x-2 text-mute opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
                  )}
                >
                  {s.label}
                </span>
                {/* dot */}
                <span
                  className={cn(
                    "block shrink-0 rounded-full transition-all duration-300",
                    isActive
                      ? "h-2 w-2 bg-cyan shadow-glow-cyan"
                      : isNext
                        ? "h-1.5 w-1.5 bg-mute/50 lg:bg-line lg:group-hover:bg-mute"
                        : "h-1.5 w-1.5 bg-line lg:group-hover:bg-mute"
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
