import { useEffect, useRef } from "react";

// Glowing light ribbons with depth, drawn on a canvas. Decorative only.
// Canvas colours are read from the same semantic tokens as the rest of the site.
const STRANDS = 54;

export function RibbonCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const theme = getComputedStyle(document.documentElement);
    const primary = theme.getPropertyValue("--primary").trim();
    const accent = theme.getPropertyValue("--pop").trim();

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      if (height === 0 || width === 0) return;

      for (let i = 0; i < STRANDS; i += 1) {
        const u = i / (STRANDS - 1);

        ctx.beginPath();
        let depthSum = 0;
        let steps = 0;
        for (let y = -20; y <= height + 20; y += 14) {
          const v = y / height;
          const theta = u * Math.PI * 1.35 + v * 2.4 + t * 0.22;
          const depth = Math.sin(theta);
          const x =
            width * 0.52 +
            Math.cos(theta) * width * 0.3 +
            Math.sin(v * 3.1 + t * 0.35 + u) * width * 0.07;
          if (y === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          depthSum += depth;
          steps += 1;
        }
        const near = (depthSum / steps + 1) / 2;
        ctx.lineWidth = 0.6 + near * 1.2;
        ctx.globalAlpha = 0.12 + near * 0.32;
        ctx.strokeStyle = i % 9 === 0 ? accent : primary;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      if (!still && visible) frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      if (still) draw(0);
    };
    window.addEventListener("resize", onResize);

    // Stop drawing while the ribbons are scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      const now = entry?.isIntersecting ?? true;
      if (now && !visible && !still) frame = requestAnimationFrame(draw);
      visible = now;
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
