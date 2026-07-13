"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { PROFILE, SECTIONS, OS_VERSION, yearsSince } from "@/lib/data/profile";
import { scrollToId } from "@/lib/utils";

export default function Footer() {
  const [time, setTime] = useState("--:--:--");
  const [isMac, setIsMac] = useState(true);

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
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative border-t border-line">
      <div className="cx py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* wordmark + readout */}
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-ink">
              BHAVIK<span className="text-cyan">.</span>OS
            </p>
            <dl className="mt-5 space-y-1.5 font-mono text-[12px] uppercase tracking-[0.16em] text-dim">
              <div className="flex gap-3">
                <dt className="w-16">release</dt>
                <dd className="text-mute">
                  {OS_VERSION}.{new Date().getFullYear()}
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16">time</dt>
                <dd className="tabular-nums text-mute" suppressHydrationWarning>
                  {time} {PROFILE.timezoneLabel}
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16">uptime</dt>
                <dd className="text-mute">{yearsSince()} years</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16">coords</dt>
                <dd className="text-mute">23.03°N 72.58°E — Ahmedabad</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16">status</dt>
                <dd className="text-neon">● online</dd>
              </div>
            </dl>
          </div>

          {/* quick nav */}
          <nav aria-label="Footer">
            <p className="label mb-4 text-dim">index</p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {SECTIONS.filter((s) => s.id !== "hero").map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollToId(s.id)}
                    data-cursor="hover"
                    className="font-mono text-[13px] uppercase tracking-[0.14em] text-mute transition-colors hover:text-cyan"
                  >
                    <span className="mr-2 text-dim">{s.num}</span>
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
              press{" "}
              <kbd className="rounded border border-line px-1 py-0.5">
                {isMac ? "⌘" : "Ctrl"}
              </kbd>{" "}
              <kbd className="rounded border border-line px-1 py-0.5">K</kbd>{" "}
              anywhere
            </p>
          </nav>

          {/* back to top */}
          <Magnetic>
            <button
              onClick={() => scrollToId("hero")}
              data-cursor="hover"
              aria-label="Back to top"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-mute transition-all hover:border-cyan/60 hover:text-cyan hover:shadow-glow-cyan"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </Magnetic>
        </div>

        <div className="mt-12 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All systems nominal.
          </p>
        </div>
      </div>
    </footer>
  );
}
