import { useEffect, useRef } from "react";

const STAR_COLOURS = ["#fbfbcb", "#87fbf9", "#FAA0A0", "#c1ffe4"];
const STAR_COUNT = 300;
const STAR_SEED = 0x5eed;

/** Deterministic PRNG so resizing does not reshuffle the sky. */
const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const StarCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;

    const draw = () => {
      // Render at device resolution so stars stay crisp instead of blurred.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const random = mulberry32(STAR_SEED);

      for (let i = 0; i < STAR_COUNT; i++) {
        const x = Math.round(random() * width);
        const y = Math.round(random() * height);
        const size = random() > 0.9 ? 5 : 2;
        const opacity = random() * 0.6 + 0.4;
        const colour =
          STAR_COLOURS[Math.floor(random() * STAR_COLOURS.length)];

        ctx.globalAlpha = opacity;
        ctx.shadowBlur = size;
        ctx.shadowColor = colour;
        ctx.fillStyle = colour;
        ctx.fillRect(x, y, size, size);
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    // Debounce through rAF: a window resize fires far more often than we paint.
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    schedule();
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
};
