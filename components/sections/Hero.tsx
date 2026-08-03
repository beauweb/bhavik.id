"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { on, scrollToId, emit } from "@/lib/utils";
import { PROFILE } from "@/lib/data/profile";
import HeroCanvas from "@/components/sections/HeroCanvas";
import Magnetic from "@/components/ui/Magnetic";
import Scramble from "@/components/ui/Scramble";
import { Button } from "@/components/ui/Button";

const NAME_LINES = ["BHAVIK", "PANCHAL"];
const CHIPS = ["WordPress", "AWS", "Linux", "PHP", "Security", "Performance"];

/** Split a word into animatable chars while keeping it readable to AT. */
function SplitWord({ word }: { word: string }) {
  return (
    <span className="split-line block">
      {word.split("").map((ch, i) => (
        <span key={i} className="hero-char inline-block will-change-transform">
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/mac/i.test(navigator.platform || navigator.userAgent));
  }, []);

  /* entrance choreography — waits for the boot sequence */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.set(".hero-char", { yPercent: 110 });
      gsap.set("[data-hero-fade]", { opacity: 0, y: 18 });
    }, rootRef);

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(".hero-char", {
        yPercent: 0,
        duration: 1.05,
        stagger: 0.028,
      }).to(
        "[data-hero-fade]",
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        "-=0.55"
      );
    };

    const off = on("os:booted", play);
    if (window.__osBooted) play();
    const fallback = setTimeout(play, 2600); // never leave the hero blank

    return () => {
      off();
      clearTimeout(fallback);
      ctx.revert();
    };
  }, []);

  /* pointer parallax on the headline + scroll-driven exit */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // the hero content drifts up and dims as it hands off to the story
      gsap.to("[data-hero-inner]", {
        yPercent: -14,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom 35%",
          scrub: 0.4,
        },
      });
    }, rootRef);

    let onMove: ((e: PointerEvent) => void) | null = null;
    const el = rootRef.current;
    if (fine && el) {
      const xTo = gsap.quickTo("[data-hero-title]", "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo("[data-hero-title]", "y", { duration: 0.7, ease: "power3.out" });
      onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        xTo(nx * 22);
        yTo(ny * 14);
      };
      el.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      if (onMove && el) el.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-12 sm:pt-11"
    >
      <div className="grid-field absolute inset-0" aria-hidden="true" />
      <HeroCanvas />

      {/* ambient corner light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-violet/10 blur-[140px]"
      />

      <div data-hero-inner className="cx relative z-10 w-full py-20 sm:py-24">
        {/* system path chip */}
        <div data-hero-fade className="mb-7 sm:mb-9">
          <p className="label inline-flex items-center gap-3 rounded-full border border-line bg-panel/60 px-4 py-2 text-cyan">
            <span
              className="h-1.5 w-1.5 rounded-full bg-neon motion-safe:animate-pulse-dot"
              aria-hidden="true"
            />
            <Scramble text="~/senior-software-engineer" rescrambleOnHover />
          </p>
        </div>

        {/* headline */}
        <h1
          aria-label={PROFILE.name}
          data-hero-title
          className="hero-title font-display font-semibold text-ink will-change-transform"
        >
          {NAME_LINES.map((line) => (
            <span aria-hidden="true" key={line} className="block">
              <SplitWord word={line} />
            </span>
          ))}
        </h1>

        {/* subline */}
        <p
          data-hero-fade
          className="mt-7 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
        >
          {PROFILE.tagline}{" "}
          <span className="font-semibold text-ink">11+ years in production</span>
          {" "}— {PROFILE.location}.
        </p>

        {/* stack chips — single row, no wrap */}
        <ul
          data-hero-fade
          className="mt-7 flex flex-nowrap gap-2 overflow-x-auto pb-1 scrollbar-none"
          aria-label="Core stack"
        >
          {CHIPS.map((c) => (
            <li
              key={c}
              className="shrink-0 rounded-md border border-line bg-panel/50 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-mute"
            >
              {c}
            </li>
          ))}
        </ul>

        {/* CTAs */}
        <div data-hero-fade className="mt-9 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Magnetic className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto" onClick={() => scrollToId("experience")}>
              View deployment history
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Button>
          </Magnetic>
          <Magnetic className="w-full sm:w-auto">
            <Button
              className="w-full sm:w-auto"
              variant="ghost"
              onClick={() => {
                scrollToId("terminal");
                setTimeout(() => emit("terminal:focus"), 650);
              }}
            >
              <span className="text-neon" aria-hidden="true">
                ❯
              </span>
              Open terminal
            </Button>
          </Magnetic>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-dim md:block">
            or press{" "}
            <kbd className="rounded border border-line px-1.5 py-0.5 text-mute">
              {isMac ? "⌘" : "Ctrl"}
            </kbd>{" "}
            <kbd className="rounded border border-line px-1.5 py-0.5 text-mute">
              K
            </kbd>
          </p>
        </div>
      </div>

      {/* scroll cue */}
      <div
        data-hero-fade
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-dim">
          scroll
          <span className="block h-9 w-px overflow-hidden bg-line">
            <span className="block h-3 w-px animate-[scrollcue_1.6s_ease-in-out_infinite] bg-cyan" />
          </span>
        </div>
      </div>

    </section>
  );
}
