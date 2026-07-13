"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE, OS_VERSION, yearsSince } from "@/lib/data/profile";
import { emit, scrollToId } from "@/lib/utils";

/**
 * The top strip that makes the whole page read as a running system:
 * status dot · BHAVIK.OS version · uptime · live IST clock · ⌘K.
 */
export default function StatusBar() {
  const [time, setTime] = useState("--:--:--");
  const [isMac, setIsMac] = useState(true);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMac(/mac/i.test(navigator.platform || navigator.userAgent));
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: PROFILE.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);

    /* scroll progress — rAF-throttled, writes one transform */
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${p})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="glass fixed inset-x-0 top-0 z-[80] h-12 sm:h-11">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-3 px-4 font-mono text-[11px] tracking-[0.12em] text-mute sm:px-6">
        {/* left: identity */}
        <button
          onClick={() => scrollToId("hero")}
          data-cursor="hover"
          className="flex items-center gap-2.5 uppercase transition-colors hover:text-ink"
          aria-label="Back to top"
        >
          <span
            className="h-2 w-2 rounded-full bg-neon shadow-glow-neon motion-safe:animate-pulse-dot"
            aria-hidden="true"
          />
          <span className="font-semibold text-ink">BHAVIK.OS</span>
          <span className="hidden text-dim sm:inline">
            {OS_VERSION}.{new Date().getFullYear()}
          </span>
        </button>

        {/* right: telemetry */}
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="hidden uppercase md:inline">
            uptime {yearsSince()}y
          </span>
          <span className="uppercase tabular-nums" suppressHydrationWarning>
            {time} <span className="text-dim">{PROFILE.timezoneLabel}</span>
          </span>
          <button
            onClick={() => emit("palette:open")}
            data-cursor="hover"
            className="min-h-9 rounded-md border border-line px-2 py-1 uppercase transition-colors hover:border-cyan/60 hover:text-cyan"
            aria-label="Open command palette"
          >
            {isMac ? "⌘" : "Ctrl+"}K
          </button>
        </div>
      </div>
      {/* page scroll progress */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-line/50"
      >
        <div
          ref={progressRef}
          className="h-px w-full origin-left scale-x-0 bg-gradient-to-r from-cyan via-violet to-neon"
        />
      </div>
    </header>
  );
}
