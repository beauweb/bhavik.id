"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  AtSign,
  Check,
  Copy,
  Github,
  Linkedin,
  MessageCircle,
  Blocks,
  Send,
  Twitter,
  Newspaper,
  BookOpen,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import Spot from "@/components/ui/Spot";
import { ButtonLink } from "@/components/ui/Button";
import { PROFILE, LINKS } from "@/lib/data/profile";
import { copyText } from "@/lib/utils";

const SOCIALS = [
  { ...LINKS.github, icon: <Github size={18} aria-hidden="true" /> },
  { ...LINKS.linkedin, icon: <Linkedin size={18} aria-hidden="true" /> },
  { ...LINKS.medium, icon: <BookOpen size={18} aria-hidden="true" /> },
  { ...LINKS.x, icon: <Twitter size={18} aria-hidden="true" /> },
  { ...LINKS.wordpress, icon: <Blocks size={18} aria-hidden="true" /> },
  { ...LINKS.dailydev, icon: <Newspaper size={18} aria-hidden="true" /> },
  { ...LINKS.mastodon, icon: <AtSign size={18} aria-hidden="true" /> },
  { ...LINKS.discord, icon: <MessageCircle size={18} aria-hidden="true" /> },
];

/**
 * [07] ~/contact — "Establish connection".
 * The email is the hero of this section: giant, glitching on hover,
 * one tap to copy. Seven channels below it, each a spotlight card.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: PROFILE.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);

  async function onCopy() {
    const ok = await copyText(PROFILE.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28 lg:py-40">
      {/* ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-cyan/[0.06] blur-[160px]"
      />

      <div className="cx relative">
        <SectionHeading
          num="07"
          path="contact"
          title="Establish connection"
          desc="Currently operating from Ahmedabad. Open to hard problems, serious platforms, and teams that care about speed."
        />

        {/* the email — the single most important element on the page */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="hover"
              className="glitch-hover break-all font-display text-3xl font-semibold tracking-tight text-ink underline decoration-line decoration-2 underline-offset-8 transition-colors hover:text-cyan hover:decoration-cyan sm:text-5xl md:text-6xl"
            >
              {PROFILE.email}
            </a>
            <button
              onClick={onCopy}
              data-cursor="hover"
              aria-label={copied ? "Email copied" : "Copy email address"}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line p-3 text-mute transition-all hover:border-cyan/60 hover:text-cyan hover:shadow-glow-cyan"
            >
              {copied ? (
                <Check size={16} className="text-neon" aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
            </button>
            <span
              aria-live="polite"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-neon"
            >
              {copied ? "copied to clipboard ✓" : ""}
            </span>
          </div>
        </Reveal>

        {/* secondary channels */}
        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.16em] text-mute">
            <a
              href={`tel:${PROFILE.phoneRaw}`}
              className="transition-colors hover:text-ink"
              data-cursor="hover"
            >
              {PROFILE.phone}
            </a>
            <span className="mx-3 text-dim">·</span>
            {PROFILE.location}
            <span className="mx-3 text-dim">·</span>
            local time{" "}
            <span className="tabular-nums text-ink" suppressHydrationWarning>
              {time}
            </span>{" "}
            {PROFILE.timezoneLabel}
          </p>
        </Reveal>

        {/* CTAs */}
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Magnetic>
              <ButtonLink href={`mailto:${PROFILE.email}`}>
                <Send size={14} aria-hidden="true" />
                Send transmission
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink variant="ghost" href={PROFILE.cvPath} download>
                <ArrowDownToLine size={14} aria-hidden="true" />
                Download CV
              </ButtonLink>
            </Magnetic>
          </div>
        </Reveal>

        {/* social grid — all seven channels */}
        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SOCIALS.map((s, i) => (
            <Reveal as="li" key={s.label} delay={(i % 4) * 0.06}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="block h-full"
              >
                <Spot className="hud group flex h-full items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className="text-mute transition-colors group-hover:text-cyan">
                    {s.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-ink">
                      {s.label}
                    </span>
                    <span className="block truncate font-mono text-[11px] text-dim">
                      {s.handle}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                  >
                    ↗
                  </span>
                </Spot>
              </a>
            </Reveal>
          ))}
        </ul>

        {/* decorative ssh */}
        <Reveal delay={0.2}>
          <p className="mt-14 font-mono text-[12px] text-dim">
            <span className="text-neon">$</span> ssh bhavik@bhavik.id
            <span className="caret" aria-hidden="true" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
