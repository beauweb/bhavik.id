import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Tailwind-safe className merge. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/* ------------------------------------------------------------------ */
/* Lenis-aware smooth scrolling                                        */
/* ------------------------------------------------------------------ */

type LenisLike = {
  scrollTo: (
    target: string | number | HTMLElement,
    opts?: { offset?: number; duration?: number; lock?: boolean }
  ) => void;
  stop: () => void;
  start: () => void;
};

declare global {
  interface Window {
    __lenis?: LenisLike;
    __osBooted?: boolean;
  }
}

/** Scroll to a section id, respecting Lenis when present. */
export function scrollToId(id: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: -72, duration: 1.15 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ------------------------------------------------------------------ */
/* Clipboard (with legacy fallback)                                    */
/* ------------------------------------------------------------------ */

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch {
      return false;
    }
  }
}

/* ------------------------------------------------------------------ */
/* Tiny typed event bus (CustomEvent under the hood)                   */
/* ------------------------------------------------------------------ */

export type OsEvent =
  | "os:booted" //   preloader finished — hero may enter
  | "palette:open" // open the ⌘K command palette
  | "terminal:focus" // scroll to + focus the terminal input
  | "fx:toggle"; //  toggle the hero canvas field

export function emit(event: OsEvent, detail?: unknown) {
  if (typeof window === "undefined") return;
  if (event === "os:booted") window.__osBooted = true;
  window.dispatchEvent(new CustomEvent(event, { detail }));
}

export function on(event: OsEvent, handler: (e: CustomEvent) => void) {
  if (typeof window === "undefined") return () => {};
  const h = handler as EventListener;
  window.addEventListener(event, h);
  return () => window.removeEventListener(event, h);
}
