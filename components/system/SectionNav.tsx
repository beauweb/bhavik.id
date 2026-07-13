"use client";

import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "@/lib/data/profile";
import { cn, scrollToId } from "@/lib/utils";

/**
 * Fixed dots on the right edge (lg+). IntersectionObserver marks the
 * section closest to the viewport center as active.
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

  return (
    <nav
      aria-label="Sections"
      className="fixed right-6 top-1/2 z-[75] hidden -translate-y-1/2 lg:block"
    >
      <ul className="flex flex-col items-end gap-4">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <button
                onClick={() => scrollToId(s.id)}
                data-cursor="hover"
                aria-label={`${s.num} — ${s.label}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-3 py-0.5"
              >
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300",
                    isActive
                      ? "translate-x-0 text-cyan opacity-100"
                      : "translate-x-2 text-mute opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  )}
                >
                  {s.label}
                </span>
                <span
                  className={cn(
                    "block rounded-full transition-all duration-300",
                    isActive
                      ? "h-2 w-2 bg-cyan shadow-glow-cyan"
                      : "h-1.5 w-1.5 bg-line group-hover:bg-mute"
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
