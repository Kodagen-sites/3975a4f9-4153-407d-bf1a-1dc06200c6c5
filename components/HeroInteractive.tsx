"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/content/site-config";
import { ScrollHint } from "@/components/motion";

/**
 * Archetype E — WebGL-flavoured interactive hero, hand-rolled on a 2D canvas
 * so it ships with ZERO extra dependencies (no three / R3F on React 19).
 *
 * A real bookstore photograph sits behind a live particle constellation that
 * drifts, links nearby nodes, and parallax-tilts toward the pointer — the
 * "interactive" surface the archetype calls for, with no video anywhere.
 */
export default function HeroInteractive({ image }: { image: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const cv: HTMLCanvasElement = canvas;
    const c: CanvasRenderingContext2D = ctx;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];

    function seed() {
      const count = Math.min(90, Math.floor((w * h) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
      }));
    }

    function resize() {
      const rect = cv.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.floor(w * dpr);
      cv.height = Math.floor(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function draw() {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const shiftX = (pointer.x - 0.5) * 40;
      const shiftY = (pointer.y - 0.5) * 40;

      c.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0) n.x = w;
        if (n.x > w) n.x = 0;
        if (n.y < 0) n.y = h;
        if (n.y > h) n.y = 0;
      }

      // links between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.28;
            c.strokeStyle = `rgba(127,168,255,${alpha})`;
            c.lineWidth = 0.6;
            c.beginPath();
            c.moveTo(a.x + shiftX, a.y + shiftY);
            c.lineTo(b.x + shiftX, b.y + shiftY);
            c.stroke();
          }
        }
      }

      for (const n of nodes) {
        c.beginPath();
        c.arc(n.x + shiftX, n.y + shiftY, n.r, 0, Math.PI * 2);
        c.fillStyle = "rgba(160,190,255,0.85)";
        c.fill();
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    }

    function onMove(e: PointerEvent) {
      const rect = cv.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    if (reduce) draw();
    else raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const { h1 } = siteConfig.hero;

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: "brightness(0.42) saturate(0.9) contrast(1.05)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mb-6 font-mono text-[11px] uppercase tracking-[0.28em] text-white/70"
        >
          <span className="mr-3 inline-block h-px w-10 align-middle bg-primary" />
          Independent bookstore · Marlowe Street, Brooklyn
        </motion.div>

        <h1 className="max-w-[16ch] font-display text-[clamp(44px,8vw,112px)] font-medium leading-[0.98] tracking-[-0.02em] text-white">
          {h1.map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 + i * 0.12 }}
              className="block"
            >
              {line.accent ? (
                <span className="italic text-accent">{line.text}</span>
              ) : (
                line.text
              )}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-8 max-w-[560px] text-lg leading-relaxed text-white/75"
        >
          {siteConfig.company.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display text-sm font-medium text-white transition hover:bg-accent hover:text-ink"
          >
            {siteConfig.cta.primary} →
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-display text-sm font-medium text-white/90 transition hover:border-white hover:text-white"
          >
            {siteConfig.cta.secondary}
          </Link>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <ScrollHint label="Scroll to browse" accentColor="#7FA8FF" />
      </div>
    </section>
  );
}
