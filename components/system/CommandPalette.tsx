"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowDownToLine,
  AtSign,
  Blocks,
  BookOpen,
  Chrome,
  Compass,
  ExternalLink,
  Github,
  Linkedin,
  MessageCircle,
  Phone,
  Sparkles,
  SquareTerminal,
  Twitter,
  Newspaper,
} from "lucide-react";
import { PROFILE, LINKS, SECTIONS } from "@/lib/data/profile";
import { CHROME_EXTENSIONS } from "@/lib/data/extensions";
import { cn, copyText, emit, on, scrollToId } from "@/lib/utils";

type Command = {
  id: string;
  group: "Navigate" | "Actions" | "System";
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  /** return true to keep palette open (e.g. to show "copied") */
  run: () => boolean | void;
};

/**
 * The primary navigation instrument of BHAVIK.OS.
 * ⌘K / Ctrl+K opens it anywhere; arrows + Enter drive it; Esc closes.
 */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setIndex(0);
    setCopied(null);
    document.documentElement.classList.remove("no-scroll");
    window.__lenis?.start();
    requestAnimationFrame(() => previousFocusRef.current?.focus());
  }, []);

  const openPalette = useCallback(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setOpen(true);
    document.documentElement.classList.add("no-scroll");
    window.__lenis?.stop();
  }, []);

  /* global hotkey + external trigger */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open ? close() : openPalette();
      } else if (e.key === "Escape" && open) {
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    const off = on("palette:open", openPalette);
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, [open, close, openPalette]);

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  /* Keep keyboard focus within the modal while it is open. */
  useEffect(() => {
    if (!open) return;
    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onTab);
    return () => window.removeEventListener("keydown", onTab);
  }, [open]);

  const commands = useMemo<Command[]>(() => {
    const nav: Command[] = SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      group: "Navigate",
      label: `${s.label}`,
      hint: `[${s.num}]`,
      keywords: `go jump section ${s.label} ${s.id}`,
      icon: <Compass size={15} />,
      run: () => {
        close();
        scrollToId(s.id);
      },
    }));

    const actions: Command[] = [
      {
        id: "copy-email",
        group: "Actions",
        label: copied === "copy-email" ? "Email copied ✓" : "Copy email",
        hint: PROFILE.email,
        keywords: "copy email mail contact",
        icon: copied === "copy-email" ? <Sparkles size={15} /> : <AtSign size={15} />,
        run: () => {
          copyText(PROFILE.email).then(() => setCopied("copy-email"));
          setTimeout(close, 900);
          return true;
        },
      },
      {
        id: "copy-phone",
        group: "Actions",
        label: copied === "copy-phone" ? "Phone copied ✓" : "Copy phone",
        hint: PROFILE.phone,
        keywords: "copy phone call number",
        icon: copied === "copy-phone" ? <Sparkles size={15} /> : <Phone size={15} />,
        run: () => {
          copyText(PROFILE.phoneRaw).then(() => setCopied("copy-phone"));
          setTimeout(close, 900);
          return true;
        },
      },
      {
        id: "download-cv",
        group: "Actions",
        label: "Download CV",
        hint: "PDF",
        keywords: "cv resume download pdf",
        icon: <ArrowDownToLine size={15} />,
        run: () => {
          close();
          const a = document.createElement("a");
          a.href = PROFILE.cvPath;
          a.download = "Bhavik-Panchal-CV.pdf";
          a.click();
        },
      },
      {
        id: "open-github",
        group: "Actions",
        label: "Open GitHub",
        hint: LINKS.github.handle,
        keywords: "github code repos open",
        icon: <Github size={15} />,
        run: () => {
          close();
          window.open(LINKS.github.url, "_blank", "noopener");
        },
      },
      {
        id: "open-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        hint: LINKS.linkedin.handle,
        keywords: "linkedin profile open",
        icon: <Linkedin size={15} />,
        run: () => {
          close();
          window.open(LINKS.linkedin.url, "_blank", "noopener");
        },
      },
      {
        id: "open-medium",
        group: "Actions",
        label: "Open Medium",
        hint: LINKS.medium.handle,
        keywords: "medium blog articles writing open",
        icon: <BookOpen size={15} />,
        run: () => {
          close();
          window.open(LINKS.medium.url, "_blank", "noopener");
        },
      },
      {
        id: "open-x",
        group: "Actions",
        label: "Open X / Twitter",
        hint: LINKS.x.handle,
        keywords: "x twitter tweet open social",
        icon: <Twitter size={15} />,
        run: () => {
          close();
          window.open(LINKS.x.url, "_blank", "noopener");
        },
      },
      {
        id: "open-mastodon",
        group: "Actions",
        label: "Open Mastodon",
        hint: LINKS.mastodon.handle,
        keywords: "mastodon fediverse open social",
        icon: <AtSign size={15} />,
        run: () => {
          close();
          window.open(LINKS.mastodon.url, "_blank", "noopener");
        },
      },
      {
        id: "open-wordpress",
        group: "Actions",
        label: "Open WordPress.org profile",
        hint: LINKS.wordpress.handle,
        keywords: "wordpress wp org profile open",
        icon: <Blocks size={15} />,
        run: () => {
          close();
          window.open(LINKS.wordpress.url, "_blank", "noopener");
        },
      },
      {
        id: "open-dailydev",
        group: "Actions",
        label: "Open daily.dev Profile",
        hint: "developer profile",
        keywords: "dailydev daily dev profile open",
        icon: <Newspaper size={15} />,
        run: () => {
          close();
          window.open(LINKS.dailydev.url, "_blank", "noopener");
        },
      },
      {
        id: "open-discord",
        group: "Actions",
        label: "Join Discord",
        hint: LINKS.discord.handle,
        keywords: "discord chat community",
        icon: <MessageCircle size={15} />,
        run: () => {
          close();
          window.open(LINKS.discord.url, "_blank", "noopener");
        },
      },
      {
        id: "open-paneward",
        group: "Actions",
        label: "Paneward — Browser Privacy Lock",
        hint: "Chrome Extension",
        keywords: "paneward privacy lock password pin chrome extension",
        icon: <Chrome size={15} />,
        run: () => {
          close();
          window.open(CHROME_EXTENSIONS[0].storeUrl, "_blank", "noopener");
        },
      },
      {
        id: "open-tabrelief",
        group: "Actions",
        label: "TabRelief — One-Click Tab Relief",
        hint: "Chrome Extension",
        keywords: "tabrelief tab relief memory discard chrome extension",
        icon: <Chrome size={15} />,
        run: () => {
          close();
          window.open(CHROME_EXTENSIONS[1].storeUrl, "_blank", "noopener");
        },
      },
      {
        id: "open-ip-monitor",
        group: "Actions",
        label: "IP Address Monitor & Change Alerts",
        hint: "405+ users · Chrome Extension",
        keywords: "ip address monitor change alerts vpn network chrome extension",
        icon: <Chrome size={15} />,
        run: () => {
          close();
          window.open(CHROME_EXTENSIONS[2].storeUrl, "_blank", "noopener");
        },
      },
      {
        id: "open-smart-download",
        group: "Actions",
        label: "Smart Download Organizer",
        hint: "Chrome Extension",
        keywords: "smart download organizer folder file rules chrome extension",
        icon: <Chrome size={15} />,
        run: () => {
          close();
          window.open(CHROME_EXTENSIONS[3].storeUrl, "_blank", "noopener");
        },
      },
    ];

    const system: Command[] = [
      {
        id: "focus-terminal",
        group: "System",
        label: "Open terminal",
        hint: "bhavik@bhavik.id",
        keywords: "terminal shell console cli",
        icon: <SquareTerminal size={15} />,
        run: () => {
          close();
          scrollToId("terminal");
          setTimeout(() => emit("terminal:focus"), 650);
        },
      },
      {
        id: "toggle-fx",
        group: "System",
        label: "Toggle background field",
        hint: "fx",
        keywords: "effects background canvas toggle fx particles",
        icon: <Sparkles size={15} />,
        run: () => {
          close();
          emit("fx:toggle");
        },
      },
    ];

    return [...nav, ...actions, ...system];
  }, [close, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q) ||
        (c.hint ?? "").toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => setIndex(0), [query]);

  /* keep active item in view */
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-idx="${index}"]`
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[index]?.run();
    }
  };

  if (!mounted || !open) return null;

  let lastGroup = "";

  return createPortal(
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[max(3rem,env(safe-area-inset-top))] sm:pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      {/* backdrop */}
      <button
        aria-label="Close palette"
        onClick={close}
        className="absolute inset-0 cursor-default bg-bg/70 backdrop-blur-sm"
      />

      <div ref={dialogRef} className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
        {/* input */}
        <div className="flex items-center gap-3 border-b border-line px-4">
          <span className="font-mono text-sm text-neon" aria-hidden="true">
            ❯
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Type a command or search…"
            className="h-14 w-full bg-transparent font-mono text-sm text-ink placeholder:text-dim focus:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={
              filtered[index] ? `cmd-${filtered[index].id}` : undefined
            }
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-dim sm:block">
            esc
          </kbd>
        </div>

        {/* results */}
        <ul
          id="palette-list"
          ref={listRef}
          role="listbox"
          className="max-h-[46vh] overflow-y-auto p-2"
        >
          {filtered.length === 0 && (
            <li className="px-3 py-8 text-center font-mono text-sm text-dim">
              no results for “{query}”
            </li>
          )}
          {filtered.map((cmd, i) => {
            const showGroup = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <li key={cmd.id}>
                {showGroup && (
                  <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                    {cmd.group}
                  </p>
                )}
                <button
                  id={`cmd-${cmd.id}`}
                  data-idx={i}
                  role="option"
                  aria-selected={i === index}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => cmd.run()}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                    i === index ? "bg-cyan/10 text-ink" : "text-mute"
                  )}
                >
                  <span
                    className={cn(
                      "shrink-0",
                      i === index ? "text-cyan" : "text-dim"
                    )}
                  >
                    {cmd.icon}
                  </span>
                  <span className="flex-1 text-sm">{cmd.label}</span>
                  {cmd.hint && (
                    <span className="max-w-[45%] truncate font-mono text-[11px] text-dim">
                      {cmd.hint}
                    </span>
                  )}
                  {i === index && (
                    <ExternalLink
                      size={12}
                      className="shrink-0 text-dim"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* footer */}
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
          <span>↑↓ navigate · ↵ run</span>
          <span className="text-neon">● {PROFILE.domain}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
