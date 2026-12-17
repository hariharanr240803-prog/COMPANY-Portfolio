"use client";

import { useEffect, useRef, useState } from "react";

// Fixed seeds keep the filaments in place through resizes and motion changes.
const strands = Array.from({ length: 164 }, (_, index) => {
  const phase = index * 2.39996;
  return {
    phase,
    side: index % 2 ? 1 : -1,
    spread: (index + 1) / 164,
    depth: Math.cos(phase * 3.3),
    speed: 0.06 + (index % 11) * 0.006,
  };
});

function createPalette(ctx: CanvasRenderingContext2D, width: number, compact: boolean) {
  const fanWidth = compact ? width * 1.65 : width;
  // Alternate warm and cool threads, tapering into the quiet space under the copy.
  const inks = ["#6956fc", "#9852f6", "#4868ff", "#976bf4"].map(color => {
    const ink = ctx.createLinearGradient(0, 0, fanWidth * .53, 0);
    ink.addColorStop(0, "#302281");
    ink.addColorStop(.26, color);
    ink.addColorStop(.68, color);
    ink.addColorStop(1, color + "00");
    return ink;
  });
  const ribbon = ctx.createLinearGradient(0, 0, width, 0);
  ribbon.addColorStop(0, "#302281");
  ribbon.addColorStop(.31, "#6e54e9");
  ribbon.addColorStop(.55, "#4b61ca");
  ribbon.addColorStop(.83, "#395aff");
  ribbon.addColorStop(1, "#3b67f500");
  return { inks, ribbon, fanWidth };
}

function paint(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  progress: number,
  compact: boolean,
  { inks, ribbon, fanWidth }: ReturnType<typeof createPalette>,
) {
  const { sin, cos, PI } = Math;
  const mid = compact ? 0.43 : 0.41;
  const turn = progress * progress * (3 - 2 * progress);
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = "lighter";

  for (const [i, s] of strands.entries()) {
    if (compact && i % 4 < 2) continue;
    const { side, spread, phase, depth } = s;
    const pulse = sin(time * .54 + phase);
    const wave = cos(time * .43 + 5 * spread + side);
    const lower = side > 0 && spread > .56;
    const strength = compact ? .75 : .56;
    // Sample the fan as a bundle of bending fibres. The lower bundle continues
    // past the copy, where scrolling draws the individual tips into one ribbon.
    const drift = .032 * pulse + .046 * depth + .046 * wave;
    const lift = .49 * spread ** .89 + drift;
    const x0 = -.045 * fanWidth;
    const y0 = height * (mid + depth * .003);
    const x1 = (.22 + drift * .5) * fanWidth;
    const y1 = height * (mid + .013 * pulse);
    const x2 = lower
      ? width * (.24 + .05 * depth + .03 * pulse)
      : (.22 + .065 * depth + .06 * pulse) * fanWidth;
    const y2 = lower
      ? height * (.9 + drift * .75 - .045 * turn)
      : height * (mid + side * (lift * .76 + .13 * sin(phase + time * .32)));
    const x3 = lower
      ? width * (.43 + (1 - turn) * (.085 * depth + .025 * pulse))
      : fanWidth * (.56 - spread * .19 + .085 * depth);
    const y3 = lower
      ? height * (.91 + (.75 - spread) * (.34 - .29 * turn) + drift * (.4 - .36 * turn))
      : height * (mid + side * lift);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
    if (lower) {
      const bend = (.5 - turn) * .1;
      const pinch = (spread - .78) * (.49 - .44 * turn);
      ctx.bezierCurveTo(
        x3 + (x3 - x2) * .65, y3 + (y3 - y2) * .65,
        width * .76, height * (.74 + bend + pinch),
        width * 1.05, height * (.71 + bend - pinch),
      );
    }
    ctx.strokeStyle = lower ? ribbon : inks[(i + Math.floor(i / 9)) % inks.length];
    ctx.lineWidth = (compact ? .72 : .9) + .32 * depth;
    ctx.globalAlpha = strength * (.75 + .24 * sin(phase + time * .6));
    ctx.stroke();
    if (i % 5 === 0) {
      ctx.lineWidth = 6 + 3 * depth;
      ctx.globalAlpha = .045;
      ctx.stroke();
    }

    // Travel along the same cubic, without a particle system or DOM updates.
    const t = (s.speed * time + i * .618) % 1;
    const u = 1 - t;
    const x = u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3;
    const y = u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3;
    ctx.globalAlpha = sin(t * PI) * Math.max(0, Math.min(1, (.52 - x / fanWidth) * 9));
    ctx.fillStyle = "#bdcaff";
    ctx.beginPath();
    ctx.arc(x, y, .95 + .57 * depth, 0, PI * 2);
    ctx.fill();
  }
}

export default function HeroMotion() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);
  const progress = useRef(0);

  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const hero = surface.closest("section")!;
    const preview = hero.querySelector<HTMLElement>(".analytics-scene")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let visible = false;
    let width = 0;
    let height = 0;
    let compact = false;
    let palette: ReturnType<typeof createPalette>;

    function draw(now: number) {
      if (!paused && !reduced.matches) {
        frame = requestAnimationFrame(draw);
        if (now - last < 32) return;
        if (last) elapsed.current += Math.min(64, now - last) / 1000;
        last = now;
        const top = surface.getBoundingClientRect().top;
        const distance = compact ? innerHeight * .57 - top : -top;
        progress.current = Math.min(1, Math.max(0, distance / (height * .65)));
      }
      paint(ctx!, width, height, elapsed.current, reduced.matches ? .65 : progress.current, compact, palette);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!visible || document.hidden) return;
      width = surface.clientWidth;
      height = surface.clientHeight;
      compact = width <= 800;
      const scale = Math.min(devicePixelRatio, compact ? 1.5 : 1.35, 2200 / width);
      surface.width = Math.round(width * scale);
      surface.height = Math.round(height * scale);
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);
      palette = createPalette(ctx!, width, compact);
      draw(performance.now());
    }

    const resize = new ResizeObserver(sync);
    resize.observe(surface);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === surface && entry.isIntersecting !== visible) {
          visible = entry.isIntersecting;
          sync();
        } else if (entry.target === preview && entry.intersectionRatio >= .18) {
          preview.dataset.revealed = "true";
          observer.unobserve(preview);
        }
      }
    }, { threshold: [0, .18] });
    observer.observe(surface);
    if (paused || reduced.matches) {
      preview.dataset.revealed = "static";
    } else if (!preview.dataset.revealed || preview.dataset.revealed === "false") {
      preview.dataset.revealed = "false";
      observer.observe(preview);
    }
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  return (
    <>
      <canvas ref={canvas} className="strand-field" aria-hidden="true" />
      <button
        type="button"
        className="motion-toggle"
        aria-label={paused ? "Resume motion" : "Pause motion"}
        onClick={() => setPaused(value => !value)}
      >
        <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M5 3v14l11-7z" : "M5 3h3.5v14H5zm6.5 0H15v14h-3.5z"} />
        </svg>
      </button>
    </>
  );
}
