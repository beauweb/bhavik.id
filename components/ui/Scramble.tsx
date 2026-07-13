"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#________";

type ScrambleProps = {
  text: string;
  className?: string;
  /** ms per frame */
  speed?: number;
  /** also re-scramble on hover */
  rescrambleOnHover?: boolean;
};

/**
 * Terminal-style decrypt effect: characters resolve left-to-right from
 * random glyphs the first time the element is seen (and optionally on
 * hover). Screen readers always get the plain text.
 */
export default function Scramble({
  text,
  className,
  speed = 28,
  rescrambleOnHover = false,
}: ScrambleProps) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const playing = useRef(false);
  const reduced = useRef(false);

  const play = () => {
    if (playing.current || reduced.current) return;
    playing.current = true;
    let frame = 0;
    const total = text.length + 8;
    const id = setInterval(() => {
      frame++;
      const resolved = Math.floor((frame / total) * text.length * 1.4);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " ") out += " ";
        else if (i < resolved) out += text[i];
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(out);
      if (resolved >= text.length) {
        clearInterval(id);
        setDisplay(text);
        playing.current = false;
      }
    }, speed);
  };

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={rescrambleOnHover ? play : undefined}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
