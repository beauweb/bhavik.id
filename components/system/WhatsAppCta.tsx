"use client";

import { PROFILE } from "@/lib/data/profile";

/**
 * Sticky WhatsApp chat icon — fixed to the bottom-right of the viewport.
 * Uses the official WhatsApp logo SVG with recognizable green branding
 * and a subtle pulse/glow animation. Renders across all breakpoints.
 */
export default function WhatsAppCta() {
  return (
    <a
      href={PROFILE.whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Bhavik on WhatsApp"
      className="whatsapp-fab group fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl focus-visible:outline-none sm:bottom-7 sm:right-7 sm:h-[60px] sm:w-[60px] md:bottom-8 md:right-8"
    >
      {/* pulse ring animation behind the icon */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366]/30 motion-safe:animate-[whatsapp-pulse_2.4s_ease-in-out_infinite]"
      />

      {/* solid circle background */}
      <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[#25D366] transition-colors duration-300 group-hover:bg-[#20BD5A]">
        {/* Official WhatsApp icon — phone handset inside speech bubble */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 39 39"
          fill="none"
          className="h-8 w-8 sm:h-9 sm:w-9"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.5 0C8.73 0 0 8.73 0 19.5S8.73 39 19.5 39 39 30.27 39 19.5 30.27 0 19.5 0Zm0 3.12c9.04 0 16.38 7.34 16.38 16.38S28.54 35.88 19.5 35.88 3.12 28.54 3.12 19.5 10.46 3.12 19.5 3.12Z"
            fill="white"
            fillOpacity="0"
          />
          <path
            d="M27.16 22.03c-.43-.22-2.54-1.25-2.93-1.4-.39-.14-.68-.22-.97.22-.28.43-1.1 1.4-1.35 1.68-.25.29-.5.32-.92.11-.43-.22-1.81-.67-3.45-2.13-1.28-1.14-2.14-2.54-2.39-2.97-.25-.43-.03-.66.19-.87.2-.19.43-.5.64-.75.22-.25.29-.43.43-.72.14-.28.07-.54-.04-.75-.1-.22-.96-2.33-1.32-3.18-.35-.84-.7-.72-.97-.74-.25-.01-.53-.02-.82-.02-.28 0-.75.11-1.14.54-.39.43-1.5 1.47-1.5 3.58 0 2.11 1.54 4.15 1.75 4.44.22.28 3.03 4.62 7.33 6.48 1.03.44 1.83.71 2.45.9 1.03.33 1.97.28 2.71.17.82-.12 2.54-1.04 2.9-2.04.36-1 .36-1.86.25-2.04-.1-.18-.39-.28-.82-.5Z"
            fill="white"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6.64 32.55l1.72-6.28A12.87 12.87 0 016.37 19.6C6.38 12.36 12.24 6.5 19.49 6.5c3.5 0 6.8 1.37 9.28 3.85a13.04 13.04 0 013.84 9.28c-.01 7.24-5.87 13.1-13.12 13.1a13.1 13.1 0 01-6.26-1.6l-6.59 1.42Zm7.09-3.88l.4.23a10.88 10.88 0 005.37 1.42c6.02 0 10.9-4.88 10.91-10.9 0-2.91-1.13-5.65-3.19-7.71a10.83 10.83 0 00-7.72-3.2c-6.02 0-10.9 4.89-10.91 10.9 0 1.95.52 3.86 1.52 5.53l.25.41-1.07 3.91 4.44-1.59Z"
            fill="white"
          />
        </svg>
      </span>
    </a>
  );
}
