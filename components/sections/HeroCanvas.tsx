"use client";

import { useEffect, useRef } from "react";
import { on } from "@/lib/utils";

type Node = { x: number; y: number; vx: number; vy: number };

/**
 * The living background of the hero: a drifting network of nodes that
 * link to each other and to the cursor, with a soft cyan/violet light
 * following the pointer. Canvas 2D — cheap, GPU-friendly, ~60fps.
 *
 * Budget discipline:
 *  - node count scales with area, hard-capped
 *  - pauses when offscreen or the tab is hidden
 *  - one static frame for reduced-motion users
 *  - fully removable via the ⌘K "toggle background field" command
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let nodes: Node[] = [];
    let raf = 0;
    let running = false;
    let inView = true;
    let fxOn = true;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, active: false };

    const LINK = coarse ? 88 : 110;
    const MOUSE_LINK = 180;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      const divisor = coarse ? 46000 : 20000;
      const min = coarse ? 20 : 36;
      const max = coarse ? 52 : 120;
      const count = Math.max(min, Math.min(max, Math.floor((w * h) / divisor)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
      }));
    }

    function drawFrame(animate: boolean) {
      ctx!.clearRect(0, 0, w, h);

      // pointer light
      if (mouse.active) {
        const g = ctx!.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, 260
        );
        g.addColorStop(0, "rgba(65,232,255,0.07)");
        g.addColorStop(0.55, "rgba(157,140,255,0.04)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx!.fillStyle = g;
        ctx!.fillRect(0, 0, w, h);
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -8) n.x = w + 8;
          else if (n.x > w + 8) n.x = -8;
          if (n.y < -8) n.y = h + 8;
          else if (n.y > h + 8) n.y = -8;
        }

        // node → node links
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const a = (1 - Math.sqrt(d2) / LINK) * 0.16;
            ctx!.strokeStyle = `rgba(140,150,171,${a})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(n.x, n.y);
            ctx!.lineTo(m.x, m.y);
            ctx!.stroke();
          }
        }

        // node → cursor links
        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE_LINK * MOUSE_LINK) {
            const a = (1 - Math.sqrt(d2) / MOUSE_LINK) * 0.5;
            ctx!.strokeStyle = `rgba(65,232,255,${a})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(n.x, n.y);
            ctx!.lineTo(mouse.x, mouse.y);
            ctx!.stroke();
          }
        }

        ctx!.fillStyle = "rgba(232,237,246,0.55)";
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, 1.1, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function loop() {
      drawFrame(true);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduced || !inView || !fxOn || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    /* pointer tracking on the whole hero (parent) */
    const parent = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        inView ? start() : stop();
      },
      { threshold: 0.05 }
    );

    const onVis = () => (document.hidden ? stop() : start());

    const offFx = on("fx:toggle", () => {
      fxOn = !fxOn;
      if (!fxOn) {
        stop();
        ctx!.clearRect(0, 0, w, h);
        canvas.style.opacity = "0";
      } else {
        canvas.style.opacity = "1";
        start();
      }
    });

    resize();
    if (reduced) {
      drawFrame(false); // single static frame
    } else {
      start();
    }

    window.addEventListener("resize", resize);
    if (!coarse) {
      parent.addEventListener("pointermove", onMove, { passive: true });
      parent.addEventListener("pointerleave", onLeave, { passive: true });
    }
    document.addEventListener("visibilitychange", onVis);
    io.observe(canvas);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      offFx();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000"
      style={{ opacity: 1 }}
    />
  );
}
