"use client";

import {
  Blocks,
  CloudCog,
  Gauge,
  Network,
  Zap,
  Workflow,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Spot from "@/components/ui/Spot";
import { CAPABILITIES } from "@/lib/data/profile";

const ICONS: Record<string, React.ReactNode> = {
  wordpress: <Blocks size={20} aria-hidden="true" />,
  infra: <CloudCog size={20} aria-hidden="true" />,
  performance: <Gauge size={20} aria-hidden="true" />,
  api: <Network size={20} aria-hidden="true" />,
  "problem-solving": <Zap size={20} aria-hidden="true" />,
  devops: <Workflow size={20} aria-hidden="true" />,
};

/**
 * [02] ~/capabilities — the six modules this system runs.
 */
export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-20 md:py-28 lg:py-40">
      <div className="cx">
        <SectionHeading
          num="02"
          path="capabilities"
          title="Loaded modules"
          desc="Six disciplines, each proven across multiple companies and years of production traffic."
        />

        <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {CAPABILITIES.map((cap, i) => (
            <Reveal as="li" key={cap.id} delay={(i % 3) * 0.08}>
              <Spot className="hud shine group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow-cyan sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-elev text-cyan transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-cyan/50 group-hover:shadow-glow-cyan">
                    {ICONS[cap.id]}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    mod_{String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">
                  {cap.desc}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Keywords">
                  {cap.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-dim"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Spot>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
