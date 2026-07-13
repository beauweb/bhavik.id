"use client";

import { STACK } from "@/lib/data/profile";

const ITEMS = STACK.map((s) => s.name);

/**
 * A slow, pausable ribbon of the real stack — a kinetic divider between
 * the hero and the story. Duplicated track = seamless CSS loop; the
 * global reduced-motion block freezes it.
 */
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      aria-hidden="true"
      className="marquee-mask relative -rotate-1 border-y border-line bg-panel/40 py-3.5"
    >
      <div className="marquee-track items-center gap-0">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-6 pl-6 font-mono text-[11px] uppercase tracking-[0.22em] text-mute"
          >
            {item}
            <span className="text-cyan/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
