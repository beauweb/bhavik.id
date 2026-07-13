"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { STACK, STACK_GROUPS, type StackGroup } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

type Filter = StackGroup | "all";

/**
 * [03] ~/stack — `pkg list --installed`. A registry, not skill bars:
 * every row is a real tool with the real context it's used in.
 */
export default function Stack() {
  const [filter, setFilter] = useState<Filter>("all");
  const reduced = useReducedMotion();

  const items = useMemo(
    () => (filter === "all" ? STACK : STACK.filter((s) => s.group === filter)),
    [filter]
  );

  return (
    <section id="stack" className="relative py-20 md:py-28 lg:py-40">
      <div className="cx">
        <SectionHeading
          num="03"
          path="stack"
          title="Installed packages"
          desc="No percentage bars. Just the tools, what they're used for, and how long they've been in production."
        />

        {/* filters */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Filter stack by domain"
            className="mb-8 flex flex-wrap gap-2"
          >
            {STACK_GROUPS.map((g) => {
              const active = filter === g.id;
              return (
                <button
                  key={g.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(g.id)}
                  data-cursor="hover"
                  className={cn(
                    "min-h-11 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300",
                    active
                      ? "border-cyan/70 bg-cyan/10 text-cyan"
                      : "border-line text-mute hover:border-mute hover:text-ink"
                  )}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* registry */}
        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-2xl border border-line bg-panel/40">
            <div className="hidden grid-cols-[1.1fr_1.6fr_auto_auto] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-dim md:grid">
              <span>package</span>
              <span>context</span>
              <span className="text-right">status</span>
              <span className="w-14 text-right">since</span>
            </div>

            <ul className="divide-y divide-line">
              <AnimatePresence initial={false} mode="popLayout">
                {items.map((item) => (
                  <motion.li
                    key={item.name}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 transition-colors hover:bg-elev/60 sm:px-5 md:grid-cols-[1.1fr_1.6fr_auto_auto] md:gap-4 md:px-6"
                  >
                    <span className="min-w-0 truncate font-display text-[15px] font-medium text-ink transition-colors group-hover:text-cyan">
                      {item.name}
                    </span>
                    <span className="order-last col-span-2 text-[13px] leading-relaxed text-mute md:order-none md:col-span-1">
                      {item.note}
                    </span>
                    <span className="flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-neon"
                        aria-hidden="true"
                      />
                      stable
                    </span>
                    <span className="hidden w-14 text-right font-mono text-[11px] text-dim md:block">
                      {item.since ?? "—"}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <div className="border-t border-line px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-dim sm:px-6 sm:tracking-[0.18em]">
              {items.length} packages · 0 vulnerabilities reported
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
