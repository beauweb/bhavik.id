"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import {
  PROFILE,
  LINKS,
  OS_VERSION,
  STACK,
  EXPERIENCE,
  SECTIONS,
  yearsSince,
} from "@/lib/data/profile";
import { CHROME_EXTENSIONS } from "@/lib/data/extensions";
import { on, scrollToId } from "@/lib/utils";

type Line = { type: "in" | "out" | "ok" | "err"; text: string };

const PROMPT = "bhavik@bhavik.id:~$";

const TERMINAL_FAQS = [
  {
    question: "Who is Bhavik Panchal?",
    answer:
      "Bhavik Panchal is a Senior Software Engineer and WordPress Architect in Ahmedabad with 11+ years of production experience across enterprise WordPress, AWS, Linux, and performance engineering.",
  },
  {
    question: "What does Bhavik specialize in?",
    answer:
      "His work includes enterprise WordPress architecture, 4 published Chrome extensions (Paneward, TabRelief, IP Monitor, Smart Download), Next.js, AWS infrastructure, Linux server hardening, WP-CLI integrations, Core Web Vitals optimization, and CI/CD automation.",
  },
  {
    question: "How can I contact Bhavik?",
    answer:
      "Use hello@bhavik.id, call +91 80000 03814, or run the WhatsApp command in the interactive terminal to start a direct chat.",
  },
] as const;

const NEOFETCH = String.raw`
 ██████  ██   ██  █████  ██    ██ ██ ██   ██
 ██   ██ ██   ██ ██   ██ ██    ██ ██ ██  ██
 ██████  ███████ ███████ ██    ██ ██ █████
 ██   ██ ██   ██ ██   ██  ██  ██  ██ ██  ██
 ██████  ██   ██ ██   ██   ████   ██ ██   ██`;

function buildHelp(): string[] {
  return [
    "available commands:",
    "  whoami        who is operating this system",
    "  uptime        years in production",
    "  typing        professional typing statistics",
    "  stack         installed packages",
    "  extensions    showcase 4 published chrome extensions",
    "  history       deployment history",
    "  contact       contact details and WhatsApp chat",
    "  whatsapp      start a secure WhatsApp chat",
    "  cv            download the CV (pdf)",
    "  neofetch      system information",
    "  open <x>      github|linkedin|medium|x|wordpress|dailydev|extensions",
    "  ls            list sections",
    "  ping          latency check",
    "  clear         wipe the screen",
    "  sudo hire-bhavik   you know what this does",
  ];
}

/**
 * [06] ~/terminal — not a gimmick: every command answers a question a
 * recruiter or engineer actually has, from the same data layer that
 * renders the rest of the site.
 */
export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "out", text: `BHAVIK.OS ${OS_VERSION} — interactive shell` },
    { type: "out", text: `type 'help' to see available commands` },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLUListElement>(null);

  /* external focus requests (hero CTA, ⌘K) */
  useEffect(() => on("terminal:focus", () => inputRef.current?.focus()), []);

  /* keep newest output visible */
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const print = useCallback((out: Line[]) => {
    setLines((prev) => [...prev, ...out].slice(-160));
  }, []);

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      const echo: Line = { type: "in", text: cmd };
      if (!cmd) return;

      const [name, ...args] = cmd.toLowerCase().split(/\s+/);
      const out: Line[] = [];

      switch (name) {
        case "help":
          buildHelp().forEach((t) => out.push({ type: "out", text: t }));
          break;

        case "whoami":
          out.push(
            { type: "ok", text: PROFILE.name },
            { type: "out", text: `${PROFILE.role} · ${PROFILE.location}` },
            { type: "out", text: PROFILE.tagline }
          );
          break;

        case "uptime":
          out.push({
            type: "ok",
            text: `up ${yearsSince()} years — since 2014, zero unplanned career downtime`,
          });
          break;

        case "typing":
          out.push(
            { type: "out", text: "Professional Typing Statistics:" },
            { type: "out", text: "" },
            { type: "ok", text: `  Speed:     ${PROFILE.typingSkills.speed}+ WPM` },
            { type: "ok", text: `  Accuracy:  ${PROFILE.typingSkills.accuracy}%+` },
            { type: "out", text: `  Languages: ${PROFILE.typingSkills.languages.join(", ")}` },
            { type: "out", text: "" },
            { type: "out", text: "  Professional typing with 95%+ accuracy across" },
            { type: "out", text: "  English, Hindi, and Gujarati" }
          );
          break;

        case "stack":
          out.push({ type: "out", text: `${STACK.length} packages installed:` });
          STACK.forEach((s) =>
            out.push({ type: "out", text: `  ${s.name.padEnd(34)} [${s.group}]` })
          );
          break;

        case "history":
          EXPERIENCE.forEach((e) =>
            out.push({
              type: "out",
              text: `  ${e.version}.0  ${String(e.start)}–${e.end ?? "now"}  ${e.company} — ${e.role}`,
            })
          );
          break;

        case "contact":
        case "whatsapp":
        case "chat": {
          if (name === "contact") {
            out.push(
              { type: "out", text: `  email     ${PROFILE.email}` },
              { type: "out", text: `  phone     ${PROFILE.phone}` },
              { type: "out", text: `  github    ${LINKS.github.url}` },
              { type: "out", text: `  linkedin  ${LINKS.linkedin.url}` },
              { type: "out", text: `  wp.org    ${LINKS.wordpress.url}` }
            );
          }
          out.push({ type: "ok", text: "Initializing secure WhatsApp handshake protocol..." });
          window.setTimeout(() => {
            window.open(PROFILE.whatsAppUrl, "_blank", "noopener,noreferrer");
          }, 350);
          break;
        }

        case "cv": {
          out.push({ type: "ok", text: "fetching Bhavik-Panchal-CV.pdf …" });
          const a = document.createElement("a");
          a.href = PROFILE.cvPath;
          a.download = "Bhavik-Panchal-CV.pdf";
          a.click();
          break;
        }

        case "neofetch":
          NEOFETCH.split("\n").forEach((t) =>
            out.push({ type: "ok", text: t })
          );
          out.push(
            { type: "out", text: "" },
            { type: "out", text: `  OS        BHAVIK.OS ${OS_VERSION}` },
            { type: "out", text: `  kernel    linux + aws (terminal mastery)` },
            { type: "out", text: `  uptime    ${yearsSince()} years` },
            { type: "out", text: `  host      ${PROFILE.location}` },
            { type: "out", text: `  shell     wordpress · php · node` },
            { type: "out", text: `  typing    ${PROFILE.typingSkills.speed}+ wpm · ${PROFILE.typingSkills.accuracy}% accuracy · 3 langs` },
            { type: "out", text: `  contact   ${PROFILE.email}` }
          );
          break;

        case "ping":
          out.push(
            { type: "out", text: `PING ${PROFILE.domain}: 56 data bytes` },
            {
              type: "ok",
              text: `64 bytes from ${PROFILE.domain}: icmp_seq=0 ttl=64 time=1.0 ms — always on`,
            }
          );
          break;

        case "ls":
          out.push({
            type: "out",
            text: SECTIONS.map((s) => `${s.id}/`).join("  "),
          });
          break;

        case "echo":
          out.push({ type: "out", text: raw.trim().slice(5) || "" });
          break;

        case "date":
          out.push({ type: "out", text: new Date().toString() });
          break;

        case "clear":
          setLines([]);
          setHistory((h) => [cmd, ...h]);
          setHistIdx(-1);
          return;

        case "sudo":
          if (args.join(" ") === "hire-bhavik") {
            out.push(
              { type: "ok", text: "access granted." },
              { type: "ok", text: "routing you to ~/contact …" }
            );
            setTimeout(() => scrollToId("contact"), 700);
          } else {
            out.push({
              type: "err",
              text: "permission denied — try 'sudo hire-bhavik'",
            });
          }
          break;

        case "extensions":
        case "cws":
          out.push(
            { type: "ok", text: "Chrome Web Store Published Extensions by Bhavik Panchal:" },
            { type: "out", text: "" }
          );
          CHROME_EXTENSIONS.forEach((ext) => {
            out.push(
              { type: "ok", text: `  ● ${ext.name} (${ext.version})` },
              { type: "out", text: `    Users: ${ext.users}  |  Rating: ★ ${ext.rating}  |  Status: ${ext.status}` },
              { type: "out", text: `    ${ext.tagline}` },
              { type: "out", text: `    CWS Link: ${ext.storeUrl}` },
              { type: "out", text: "" }
            );
          });
          break;

        case "open": {
          const target = args[0]?.toLowerCase();
          const map: Record<string, string> = {
            github: LINKS.github.url,
            linkedin: LINKS.linkedin.url,
            medium: LINKS.medium.url,
            x: LINKS.x.url,
            twitter: LINKS.x.url,
            mastodon: LINKS.mastodon.url,
            wordpress: LINKS.wordpress.url,
            dailydev: LINKS.dailydev.url,
            paneward: CHROME_EXTENSIONS[0].storeUrl,
            tabrelief: CHROME_EXTENSIONS[1].storeUrl,
            "ip-monitor": CHROME_EXTENSIONS[2].storeUrl,
            "smart-download": CHROME_EXTENSIONS[3].storeUrl,
            extensions: CHROME_EXTENSIONS[0].storeUrl,
            cws: CHROME_EXTENSIONS[0].storeUrl,
          };
          if (target && map[target]) {
            out.push({ type: "ok", text: `opening ${target} …` });
            window.open(map[target], "_blank", "noopener");
          } else {
            out.push({
              type: "err",
              text: "usage: open github|linkedin|medium|x|wordpress|dailydev|paneward|tabrelief|ip-monitor|smart-download|extensions",
            });
          }
          break;
        }

        default:
          out.push({
            type: "err",
            text: `command not found: ${name} — try 'help'`,
          });
      }

      setLines((prev) => [...prev, echo, ...out].slice(-160));
      setHistory((h) => [cmd, ...h]);
      setHistIdx(-1);
    },
    []
  );

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = histIdx - 1;
      if (next < 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <section id="terminal" className="relative py-20 md:py-28 lg:py-40">
      <div className="cx">
        <SectionHeading
          num="07"
          path="terminal"
          title="Talk to the system"
          desc="A real shell over the same data that renders this site. Linux terminal mastery — command-line operations, shell scripting, and system administration."
        />

        <Reveal>
          <div
            className="overflow-hidden rounded-2xl border border-line bg-[#070A10] shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
            onClick={() => inputRef.current?.focus()}
            data-cursor="hover"
          >
            {/* title bar */}
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" aria-hidden="true" />
              <span className="ml-3 font-mono text-[11px] text-dim">
                {PROMPT.replace(":~$", "")}: ~
              </span>
            </div>

            {/* output */}
            <ul
              ref={scrollRef}
              role="log"
              aria-live="polite"
              aria-label="Terminal output"
              className="m-0 h-[320px] list-none overflow-y-auto break-words px-4 py-4 font-mono text-[12.5px] leading-6 sm:h-[380px] sm:px-5 sm:text-[13px]"
            >
              {lines.map((line, i) => (
                <li
                  key={i}
                  className={
                    line.type === "in"
                      ? "text-ink"
                      : line.type === "ok"
                        ? "text-neon"
                        : line.type === "err"
                          ? "text-[#FF6B6B]"
                          : "text-mute"
                  }
                >
                  {line.type === "in" ? (
                    <>
                      <span className="text-cyan">{PROMPT}</span> {line.text}
                    </>
                  ) : (
                    <span className="whitespace-pre-wrap">{line.text || "\u00A0"}</span>
                  )}
                </li>
              ))}

              {/* prompt */}
              <li className="flex items-center gap-2">
                <span className="shrink-0 text-cyan">{PROMPT}</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKey}
                  className="w-full bg-transparent text-ink caret-neon focus:outline-none"
                  aria-label="Terminal command input"
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
              </li>
            </ul>

            {/* hint bar */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-dim sm:px-5">
              <span>try:</span>
              {["whoami", "neofetch", "sudo hire-bhavik"].map((c) => (
                <button
                  key={c}
                  onClick={(e) => {
                    e.stopPropagation();
                    run(c);
                    inputRef.current?.focus();
                  }}
                  data-cursor="hover"
                  className="min-h-9 px-1 text-mute transition-colors hover:text-cyan"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <aside className="sr-only" aria-label="Frequently asked questions about Bhavik Panchal">
          <h3>Frequently asked questions</h3>
          <ul>
            {TERMINAL_FAQS.map((faq) => (
              <li key={faq.question}>
                <h4>{faq.question}</h4>
                <p>{faq.answer}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
