"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { EXPERIENCE, spanLabel } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

/**
 * [05] ~/experience — "Deployment History".
 *
 * Desktop: left column pins while release cards scroll on the right.
 * Clicking a right-side card also updates the left panel instantly.
 * Mobile: stacked timeline.
 */
export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  /* which card owns the viewport center via scroll */
  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>("[data-idx]");
    if (!cards?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.idx));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  /* click handler: set active + smooth-scroll that card to center */
  const handleCardClick = (i: number) => {
    setActive(i);
    const card = cardRefs.current[i];
    if (!card) return;
    const offset = card.getBoundingClientRect().top + window.scrollY;
    const center = offset - window.innerHeight / 2 + card.offsetHeight / 2;
    window.scrollTo({ top: center, behavior: "smooth" });
  };

  /* spine scrub */
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      if (!spineRef.current) return;
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-releases]",
            start: "top 60%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  const current = EXPERIENCE[active] ?? EXPERIENCE[0];

  return (
    <section id="experience" ref={sectionRef} className="relative py-20 md:py-28 lg:py-40">
      <div className="cx">
        <SectionHeading
          num="06"
          path="experience"
          title="Deployment history"
          desc="Seven production releases since 2014 — every role, every company, straight from the changelog."
        />

        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
          {/* ---------- sticky release display (lg+) ---------- */}
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <p className="label text-dim">current release in view</p>

              <div className="relative mt-4 h-[150px]" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={current.version}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -26 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute font-display text-[8.5rem] font-semibold leading-none tracking-tight text-ink"
                  >
                    {current.version}
                    <span className="text-cyan">.</span>
                  </motion.p>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.version + "-meta"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6"
                >
                  <p className="font-display text-2xl font-semibold text-ink">
                    {current.company}
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-mute">
                    {current.start} — {current.end ?? "present"} ·{" "}
                    <span className="text-neon">{spanLabel(current)}</span>
                  </p>
                </motion.div>
              </AnimatePresence>

              <p className="mt-10 max-w-xs font-mono text-[11px] leading-relaxed text-dim">
                Scroll to move through the changelog. Each release is a company
                where this system ran in production.
              </p>
            </div>
          </div>

          {/* ---------- releases ---------- */}
          <div className="relative" data-releases>
            {/* spine */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[7px] top-4 hidden w-px bg-line sm:block"
            >
              <div
                ref={spineRef}
                className="h-full w-px origin-top bg-gradient-to-b from-cyan to-neon"
                style={{ transform: reduced ? undefined : "scaleY(0)" }}
              />
            </div>

            <ol className="space-y-6 sm:space-y-8 sm:pl-12">
              {EXPERIENCE.map((job, i) => {
                const isActive = i === active;
                return (
                  <Reveal as="li" key={job.version} delay={0.05}>
                    <article
                      ref={(el) => { cardRefs.current[i] = el; }}
                      data-idx={i}
                      data-active={isActive ? "" : undefined}
                      onClick={() => handleCardClick(i)}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${job.company} — ${job.role}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleCardClick(i);
                        }
                      }}
                      className={cn(
                        "hud shine relative cursor-pointer touch-manipulation p-5 transition-all duration-500 sm:p-8",
                        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan/60",
                        isActive
                          ? "border-cyan/40 bg-elev/80"
                          : "opacity-80 hover:opacity-100 lg:opacity-50 lg:hover:opacity-80"
                      )}
                    >
                      {/* node on the spine */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -left-[49px] top-9 hidden h-3.5 w-3.5 rounded-full border-2 transition-all duration-500 sm:block",
                          isActive
                            ? "border-cyan bg-cyan/30 shadow-glow-cyan"
                            : "border-line bg-bg"
                        )}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={cn(
                            "rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-500",
                            isActive
                              ? "border-cyan/60 bg-cyan/10 text-cyan"
                              : "border-line text-mute"
                          )}
                        >
                          release {job.version}.0
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-dim">
                          {job.start} — {job.end ?? "present"}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-semibold text-ink sm:text-2xl">
                        {job.company}
                      </h3>
                      <p className="mt-2 text-sm text-mute">{job.role}</p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={12} aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="text-neon">
                          ● ran {spanLabel(job)}
                        </span>
                        {job.end === null && (
                          <span className="text-cyan">live now</span>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
