"use client";

import { useEffect, useRef, useState } from "react";
import { emit } from "@/lib/utils";
import { OS_VERSION, yearsSince } from "@/lib/data/profile";

const KEY = "bhavik-os-booted";

const LINES = [
  `BHAVIK.OS ${OS_VERSION} — boot sequence`,
  "mounting /experience .......... ok",
  `loading modules: wordpress aws linux node`,
  `uptime check ................. ${yearsSince()}y in production`,
  "handshake bhavik.id .......... 200 OK",
  "starting session ▸",
];

/**
 * A ~1.4s terminal boot the first time you land, then never again
 * that session. Reduced-motion users and returning visitors skip
 * straight to content; the hero listens for `os:booted` either way.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(KEY) === "1";

    if (reduced || seen) {
      emit("os:booted");
      return;
    }

    setVisible(true);
    document.documentElement.classList.add("no-scroll");

    const timers: ReturnType<typeof setTimeout>[] = [];
    LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setShown(i + 1), 140 + i * 155));
    });

    // wipe out, then release
    timers.push(
      setTimeout(() => setLeaving(true), 140 + LINES.length * 155 + 260)
    );
    timers.push(
      setTimeout(() => {
        if (done.current) return;
        done.current = true;
        sessionStorage.setItem(KEY, "1");
        document.documentElement.classList.remove("no-scroll");
        emit("os:booted");
        setVisible(false);
      }, 140 + LINES.length * 155 + 260 + 720)
    );

    return () => {
      timers.forEach(clearTimeout);
      document.documentElement.classList.remove("no-scroll");
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-bg transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="grid-field absolute inset-0 opacity-40" />
      <div className="relative w-[min(92vw,520px)] px-2 font-mono text-[13px] leading-7 sm:text-sm">
        {LINES.slice(0, shown).map((line, i) => (
          <p
            key={i}
            className={
              i === LINES.length - 1
                ? "text-neon"
                : i === 0
                  ? "text-ink"
                  : "text-mute"
            }
          >
            <span className="mr-2 text-dim">{String(i).padStart(2, "0")}</span>
            {line}
          </p>
        ))}
        <span className="caret" />
      </div>
    </div>
  );
}
