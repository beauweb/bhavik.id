"use client";

import { useEffect, useRef } from "react";
import { GraduationCap, MapPin, Languages, Radio, Terminal, Keyboard } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import CountUp from "@/components/ui/CountUp";
import Scramble from "@/components/ui/Scramble";
import {
  PROFILE,
  EDUCATION,
  EXPERIENCE,
  yearsSince,
} from "@/lib/data/profile";

const SPECIALTY_ICONS: Record<string, React.ReactNode> = {
  terminal: <Terminal size={16} aria-hidden="true" />,
  keyboard: <Keyboard size={16} aria-hidden="true" />,
};

/**
 * [01] ~/profile — completely rebuilt around the portrait.
 *
 * Left: a large holographic portrait — tilt-reactive frame, scanline
 * sweep, corner brackets, live status chips. Right: the operator's
 * story with count-up telemetry and a compact service record.
 */
export default function About() {
  const current = EXPERIENCE[0];
  const scanRef = useRef<HTMLElement>(null);

  /* Toggle scanline effect when portrait scrolls into / out of view */
  useEffect(() => {
    const el = scanRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("scanframe-active");
        } else {
          el.classList.remove("scanframe-active");
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="profile" className="relative overflow-hidden py-20 md:py-28 lg:py-40">
      {/* ambient violet wash behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-violet/[0.07] blur-[150px]"
      />

      <div className="cx relative">
        <SectionHeading
          num="01"
          path="profile"
          title="The operator"
          desc={`One engineer, 12+ years of production systems — relentless problem-solver who never stops until every issue is resolved.`}
        />

        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,0.8fr)_1fr] md:gap-10 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-20">
          {/* ---------------- portrait module ---------------- */}
          <Reveal>
            <TiltCard max={5} className="mx-auto w-full max-w-[440px] rounded-2xl">
              <figure ref={scanRef} className="scanframe group relative overflow-hidden rounded-2xl border border-line bg-panel">
                <img
                  src="/bhavik-software-engineer.png"
                  alt={`Portrait of ${PROFILE.name}`}
                  width={700}
                  height={700}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover saturate-[0.92] transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* duotone + vignette wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-bg/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-cyan/[0.04] mix-blend-screen"
                />

                {/* corner brackets */}
                <span aria-hidden="true" className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-cyan/70" />
                <span aria-hidden="true" className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-cyan/70" />
                <span aria-hidden="true" className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-cyan/70" />
                <span aria-hidden="true" className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-cyan/70" />

                {/* top telemetry strip */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="flex items-center gap-2 rounded-full border border-line bg-bg/70 px-2.5 py-1 text-neon backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon motion-safe:animate-pulse-dot" />
                    online
                  </span>
                  <span className="hidden rounded-full border border-line bg-bg/70 px-2.5 py-1 text-mute backdrop-blur-sm sm:inline">
                    23.03°N 72.58°E
                  </span>
                </div>

                {/* identity plate */}
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan">
                    <Scramble text="operator // id-2014" rescrambleOnHover />
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                    {PROFILE.role}
                  </p>
                </figcaption>
              </figure>
            </TiltCard>

            {/* current deployment badge */}
            <div className="mx-auto mt-4 flex w-full max-w-[440px] items-start gap-3 rounded-xl border border-line bg-panel/60 px-4 py-3">
              <Radio size={14} className="shrink-0 text-neon" aria-hidden="true" />
              <p className="min-w-0 break-words font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-mute">
                currently deployed @{" "}
                <span className="text-ink">{current.company}</span>
              </p>
              <span className="ml-auto shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
                {current.version}.0
              </span>
            </div>
          </Reveal>

          {/* ---------------- story + telemetry ---------------- */}
          <div>
            <div className="space-y-6">
              {PROFILE.summary.map((para, i) => (
                <Reveal key={i} delay={0.08 + i * 0.08}>
                  <p className="text-base leading-[1.85] text-mute md:text-lg">
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* count-up telemetry */}
            <Reveal delay={0.2}>
              <dl className="mt-8 grid grid-cols-3 divide-x divide-line border-y border-line sm:mt-10">
                <div className="min-w-0 px-3 py-5 first:pl-0 sm:px-6 sm:py-6">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    Years shipped
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl">
                    <CountUp to={12} suffix="+" />
                  </dd>
                </div>
                <div className="min-w-0 px-3 py-5 sm:px-6 sm:py-6">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    Typing Speed
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl">
                    <CountUp to={PROFILE.typingSkills.speed} suffix="+" />
                    <span className="ml-1 font-mono text-base font-normal text-mute">WPM</span>
                  </dd>
                </div>
                <div className="min-w-0 px-3 py-5 sm:px-6 sm:py-6">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    Accuracy
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl">
                    <CountUp to={PROFILE.typingSkills.accuracy} suffix="%" />
                  </dd>
                </div>
              </dl>
            </Reveal>

            {/* Skills showcase */}
            <Reveal delay={0.24}>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {PROFILE.specialties.map((specialty) => (
                  <div
                    key={specialty.title}
                    className="group rounded-xl border border-line bg-panel/40 p-5 transition-all duration-300 hover:border-cyan/40 hover:bg-panel/60"
                  >
                    <h4 className="flex items-center gap-2.5 font-display text-base font-semibold text-ink">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-elev text-cyan transition-all duration-300 group-hover:border-cyan/50 group-hover:shadow-glow-cyan">
                        {SPECIALTY_ICONS[specialty.icon]}
                      </span>
                      {specialty.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-mute">
                      {specialty.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* service record */}
            <Reveal delay={0.26}>
              <div className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                <div>
                  <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    <MapPin size={12} aria-hidden="true" /> Base
                  </p>
                  <p className="text-sm text-ink">
                    {PROFILE.location}{" "}
                    <span className="text-mute">· {PROFILE.timezoneLabel}</span>
                  </p>
                </div>
                <div>
                  <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    <Languages size={12} aria-hidden="true" /> Languages
                  </p>
                  <p className="text-sm text-ink">
                    {PROFILE.languages.join(" · ")}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    <GraduationCap size={12} aria-hidden="true" /> Education
                  </p>
                  <ul className="divide-y divide-line border-y border-line">
                    {EDUCATION.slice(0, 2).map((e) => (
                      <li
                        key={e.degree}
                        className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                      >
                        <span className="text-ink">
                          {e.degree}
                          <span className="text-mute"> — {e.school}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-dim">
                          {e.years}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
