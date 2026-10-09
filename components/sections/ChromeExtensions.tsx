"use client";

import Image from "next/image";
import {
  ExternalLink,
  ShieldCheck,
  Star,
  Users,
  Cpu,
  Layers,
  Sparkles,
  Lock,
  Download,
  Activity,
  Maximize2,
  CheckCircle2,
  Chrome,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Spot from "@/components/ui/Spot";
import Magnetic from "@/components/ui/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import TiltCard from "@/components/ui/TiltCard";
import { CHROME_EXTENSIONS, EXTENSION_STATS } from "@/lib/data/extensions";

const EXTENSION_ICONS: Record<string, React.ReactNode> = {
  paneward: <Lock size={20} className="text-cyan" />,
  tabrelief: <Cpu size={20} className="text-violet" />,
  "ip-monitor": <Activity size={20} className="text-amber-400" />,
  "smart-download": <Download size={20} className="text-neon" />,
};

/**
 * [05] ~/chrome-extensions — Production Chrome Extensions published by Bhavik Panchal.
 * Features 4 live extensions from Chrome Web Store with live metrics, privacy features,
 * and direct install links.
 */
export default function ChromeExtensions() {
  return (
    <section id="extensions" className="relative overflow-hidden py-20 md:py-28 lg:py-40">
      {/* ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-1/4 h-[580px] w-[580px] rounded-full bg-cyan/[0.05] blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-1/4 h-[520px] w-[520px] rounded-full bg-violet/[0.06] blur-[150px]"
      />

      <div className="cx relative">
        <SectionHeading
          num="05"
          path="chrome-extensions"
          title="Published Chrome Extensions"
          desc="Four client-side browser utilities engineered with Manifest V3, published and actively maintained on the official Google Chrome Web Store."
        />

        {/* Telemetry Overview Strip */}
        <Reveal>
          <div className="mb-12 overflow-hidden rounded-2xl border border-line bg-panel/70 p-6 md:p-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:divide-x md:divide-line/60">
              <div className="flex flex-col md:px-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                  Published Items
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                    {EXTENSION_STATS.totalExtensions}
                  </span>
                  <span className="font-mono text-xs uppercase text-cyan">Live</span>
                </div>
                <span className="mt-1 font-mono text-[11px] text-mute">
                  Chrome Web Store
                </span>
              </div>

              <div className="flex flex-col md:px-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                  Total Installs
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                    {EXTENSION_STATS.totalUsers}
                  </span>
                  <span className="font-mono text-xs uppercase text-neon">Users</span>
                </div>
                <span className="mt-1 font-mono text-[11px] text-mute">
                  Active in production
                </span>
              </div>

              <div className="flex flex-col md:px-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                  Store Rating
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                    5.0
                  </span>
                  <span className="flex text-amber-400">
                    <Star size={16} fill="currentColor" />
                  </span>
                </div>
                <span className="mt-1 font-mono text-[11px] text-mute">
                  Flawless track record
                </span>
              </div>

              <div className="flex flex-col md:px-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                  Architecture
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    MV3
                  </span>
                  <span className="font-mono text-xs uppercase text-violet">Client</span>
                </div>
                <span className="mt-1 font-mono text-[11px] text-mute">
                  Zero external data tracking
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Extensions Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {CHROME_EXTENSIONS.map((ext, idx) => (
            <Reveal key={ext.id} delay={idx * 0.08}>
              <TiltCard max={6} className="h-full">
                <Spot className="hud group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-cyan/50 hover:shadow-glow-cyan md:p-8">
                  <div>
                    {/* Header: Icon, Titles, Badges */}
                    <div className="flex items-start gap-4 sm:gap-5">
                      {/* Extension Icon with high-tech badge container */}
                      <div className="relative shrink-0">
                        <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-line bg-elev/90 p-2 shadow-inner transition-transform duration-500 group-hover:scale-105 group-hover:border-cyan/50">
                          <Image
                            src={ext.icon}
                            alt={`${ext.shortName} icon`}
                            width={52}
                            height={52}
                            className="rounded-xl object-contain drop-shadow"
                          />
                        </div>
                        {/* Live active indicator */}
                        <span
                          className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border border-panel bg-panel"
                          title="Active on Chrome Web Store"
                        >
                          <span className="h-2 w-2 rounded-full bg-neon shadow-glow-neon animate-pulse-dot" />
                        </span>
                      </div>

                      {/* Header details */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md border border-line bg-elev/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">
                            {ext.badge}
                          </span>
                          <span className="rounded-md border border-line bg-elev/40 px-2 py-0.5 font-mono text-[10px] text-dim">
                            {ext.version}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-cyan sm:text-2xl">
                          <a
                            href={ext.storeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 focus:outline-none"
                          >
                            {ext.name}
                          </a>
                        </h3>

                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                          {ext.category}
                        </p>
                      </div>
                    </div>

                    {/* Tagline & summary */}
                    <p className="mt-5 text-[14px] font-medium leading-relaxed text-ink/90">
                      {ext.tagline}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-mute">
                      {ext.description}
                    </p>

                    {/* Highlights bullet list */}
                    <div className="mt-5 space-y-2 border-t border-line/50 pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                        Key Capabilities
                      </p>
                      <ul className="space-y-2">
                        {ext.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-mute/90"
                          >
                            <span className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-cyan/10 text-cyan">
                              <CheckCircle2 size={12} />
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Metrics strip */}
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-line/60 bg-elev/40 p-3">
                      {ext.metrics.map((m, i) => (
                        <div key={i} className="text-center">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-dim">
                            {m.label}
                          </span>
                          <span className="mt-1 block font-mono text-[12px] font-semibold text-ink">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Chips */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {ext.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-panel/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-dim"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-5">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-mute">
                        <Users size={13} className="text-cyan" />
                        <span>{ext.users}</span>
                      </div>
                      <span className="text-line">•</span>
                      <div className="flex items-center gap-1 font-mono text-[11px] text-amber-400">
                        <Star size={13} fill="currentColor" />
                        <span>5.0</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {ext.privacyUrl && (
                        <a
                          href={ext.privacyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] uppercase tracking-wider text-dim underline-offset-4 transition-colors hover:text-cyan hover:underline"
                        >
                          Privacy
                        </a>
                      )}
                      <Magnetic>
                        <ButtonLink
                          href={ext.storeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gap-2"
                        >
                          <Chrome size={14} aria-hidden="true" />
                          <span>Get Extension</span>
                          <ExternalLink size={12} className="opacity-70" />
                        </ButtonLink>
                      </Magnetic>
                    </div>
                  </div>
                </Spot>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Chrome Web Store Developer Attestation Banner */}
        <Reveal delay={0.25}>
          <div className="mt-12 rounded-2xl border border-line bg-gradient-to-r from-cyan/[0.04] via-panel to-violet/[0.04] p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan/40 bg-elev text-cyan shadow-glow-cyan">
                  <ShieldCheck size={24} />
                </span>
                <div>
                  <h4 className="font-display text-lg font-semibold text-ink">
                    Official Chrome Web Store Publisher: bhavik panchal
                  </h4>
                  <p className="mt-1 text-[14px] leading-relaxed text-mute">
                    Every extension follows Google's single-purpose policy, is reviewed and published
                    under developer namespace{" "}
                    <code className="rounded bg-elev px-1.5 py-0.5 font-mono text-cyan text-xs">
                      bhavik.id
                    </code>
                    , and operates strictly with local privacy safeguards.
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <Magnetic>
                  <ButtonLink
                    href={CHROME_EXTENSIONS[0].storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    className="border border-line hover:border-cyan/50"
                  >
                    <Chrome size={15} />
                    Explore on Chrome Web Store
                  </ButtonLink>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
