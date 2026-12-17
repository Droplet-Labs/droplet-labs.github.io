"use client";

import { useEffect, useRef, useState } from "react";

// "Confluence": the hero's ground, drawn in code. Many separate streams enter
// from the left, each wandering on its own through a seeded noise field, and
// settle into one ordered current on the right: scattered services becoming
// one platform. The same seed always draws the same water.
//
// Cost is kept low on purpose:
//  - the streams are traced once per size and cached as paths; a frame only
//    restrokes them with a moving dash, so nothing is simulated per frame
//  - small screens get fewer, shorter-stepped lines, one device pixel per
//    CSS pixel and 30 frames a second
//  - the loop stops (no frames at all) while the hero is off screen, the tab
//    is hidden or the visitor pressed pause
//  - with "reduce motion" on, one still frame is drawn and nothing moves

const SEED = 7;

type Tier = { lines: number; step: number; dpr: number; fps: number };

/** Fewer lines and cheaper frames as the screen gets smaller. */
export function tierFor(width: number): Tier {
  if (width < 640) return { lines: 22, step: 14, dpr: 1, fps: 30 };
  if (width < 1024) return { lines: 44, step: 12, dpr: 1.5, fps: 60 };
  return { lines: 78, step: 10, dpr: 1.5, fps: 60 };
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth 2D value noise on a seeded lattice, 0 to 1. */
function makeNoise(rand: () => number) {
  const size = 64;
  const grid = new Float32Array(size * size);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();
  const at = (x: number, y: number) => grid[(y & (size - 1)) * size + (x & (size - 1))];
  const fade = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const u = fade(x - xi);
    const v = fade(y - yi);
    const top = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * u;
    const bottom = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * u;
    return top + (bottom - top) * v;
  };
}

type Stream = {
  path: Path2D;
  length: number;
  base: string;
  pulse: string;
  width: number;
  dash: number;
  speed: number;
  phase: number;
};

// navy, deep aqua and white, with a few amber pulses: the page's colours on water
const BASES = ["rgba(4, 28, 44, 0.13)", "rgba(255, 255, 255, 0.5)", "rgba(8, 145, 178, 0.22)"];
const PULSES = ["rgba(245, 158, 11, 0.95)", "rgba(255, 255, 255, 0.95)", "rgba(4, 28, 44, 0.55)", "rgba(8, 145, 178, 0.9)"];

function traceStreams(width: number, height: number, tier: Tier): Stream[] {
  const rand = mulberry32(SEED);
  const noise = makeNoise(rand);
  const streams: Stream[] = [];
  const channel = height * 0.6; // where the one current runs
  const spread = height * 0.34; // how tall the ordered current stays
  for (let i = 0; i < tier.lines; i++) {
    const lane = (i + 0.5) / tier.lines; // each stream's place in the final current
    let x = -20;
    let y = (lane + (rand() - 0.5) * 0.5) * height * 1.3 - height * 0.15;
    const offset = rand() * 40;
    const path = new Path2D();
    path.moveTo(x, y);
    let length = 0;
    while (x < width + 20) {
      const progress = Math.min(1, Math.max(0, x / width));
      const wild = Math.pow(1 - progress, 1.6); // free on the left, calm on the right
      const angle = (noise(x * 0.006 + offset, y * 0.008) - 0.5) * Math.PI * 0.85 * wild;
      const target = channel + (lane - 0.5) * spread;
      const dx = Math.cos(angle) * tier.step;
      const dy = Math.sin(angle) * tier.step + (target - y) * 0.035 * progress * (tier.step / 10);
      x += Math.max(dx, tier.step * 0.35);
      y += dy;
      length += Math.hypot(dx, dy);
      path.lineTo(x, y);
    }
    streams.push({
      path,
      length,
      base: BASES[Math.floor(rand() * BASES.length)],
      pulse: PULSES[Math.floor(rand() * PULSES.length)],
      width: 0.75 + rand() * 0.9,
      dash: 28 + rand() * 70,
      speed: 22 + rand() * 38, // CSS pixels a second
      phase: rand() * 2000,
    });
  }
  return streams;
}

export function HeroCurrents() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const syncRef = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true); // no button until we know motion is allowed

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let streams: Stream[] = [];
    let tier = tierFor(window.innerWidth);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let clock = 0; // seconds of animation actually played
    let onScreen = false;
    let frames = 0;

    const draw = () => {
      context.setTransform(tier.dpr, 0, 0, tier.dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      context.lineCap = "round";
      context.setLineDash([]);
      for (const s of streams) {
        context.lineWidth = s.width;
        context.strokeStyle = s.base;
        context.stroke(s.path);
      }
      for (const s of streams) {
        context.lineWidth = s.width + 0.6;
        context.strokeStyle = s.pulse;
        context.setLineDash([s.dash, s.length]);
        context.lineDashOffset = -((clock * s.speed + s.phase) % (s.length + s.dash));
        context.stroke(s.path);
      }
      frames += 1;
      canvas.dataset.frames = String(frames);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const gap = now - last;
      if (gap < 1000 / tier.fps - 2) return; // hold small screens to their frame rate
      clock += Math.min(gap, 100) / 1000;
      last = now;
      draw();
    };

    const sync = () => {
      const run = onScreen && !document.hidden && !pausedRef.current && !reduce.matches;
      canvas.dataset.state = reduce.matches ? "still" : run ? "running" : "paused";
      if (run && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    syncRef.current = sync;

    const build = () => {
      // the layout size, not the painted one: the hero's entrance scales it
      if (canvas.clientWidth < 1 || canvas.clientHeight < 1) return;
      tier = tierFor(window.innerWidth);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * tier.dpr);
      canvas.height = Math.round(height * tier.dpr);
      streams = traceStreams(width, height, tier);
      canvas.dataset.lines = String(streams.length);
      draw();
    };

    const onMotion = () => {
      setStill(reduce.matches);
      sync();
      if (reduce.matches) draw();
    };

    const resize = new ResizeObserver(build);
    resize.observe(canvas);
    const watch = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    watch.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", onMotion);
    build();
    onMotion();

    return () => {
      resize.disconnect();
      watch.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", onMotion);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toggle = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    syncRef.current();
  };

  const label = paused ? "Play animation" : "Pause animation";
  return (
    <>
      <canvas ref={canvasRef} className="hero__currents" aria-hidden="true" />
      {!still && (
        <button
          type="button"
          className={paused ? "ui-pause loop-pause is-paused" : "ui-pause loop-pause"}
          aria-label={label}
          title={label}
          onClick={toggle}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
          </svg>
        </button>
      )}
    </>
  );
}
