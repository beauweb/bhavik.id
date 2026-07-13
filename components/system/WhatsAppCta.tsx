import { PROFILE } from "@/lib/data/profile";

/** A compact, always-available contact path for visitors who do not use the CLI. */
export default function WhatsAppCta() {
  return (
    <a
      href={PROFILE.whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect with Bhavik on WhatsApp"
      className="fixed bottom-4 right-4 z-[80] inline-flex min-h-11 items-center rounded-md border border-neon/50 bg-panel/90 px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-neon shadow-glow-neon transition-colors hover:border-neon hover:bg-neon/10 focus-visible:outline-none sm:bottom-6 sm:right-6"
    >
      [run chat]
    </a>
  );
}
