import { useEffect, useRef } from "react";

interface CosmicBackdropProps {
  variant?: "auth" | "app";
  polarity?: "cyan" | "pink";
  theme: "dark" | "light";
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const DARK_COLORS = ["#00f0ff", "#a855f7", "#ff2d95", "#3b82f6"];
const LIGHT_COLORS = ["#0284c7", "#7c3aed", "#db2777", "#2563eb"];

export default function CosmicBackdrop({
  variant = "app",
  polarity = "cyan",
  theme,
}: CosmicBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let raf = 0;
    const pointer = { x: -9999, y: -9999 };
    const palette = theme === "dark" ? DARK_COLORS : LIGHT_COLORS;
    const count = variant === "auth" ? 46 : 26;
    const maxDist = variant === "auth" ? 145 : 120;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const nodes: Node[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      r: Math.random() * 1.8 + 0.9,
      color: palette[i % palette.length],
    }));

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const baseAlpha = theme === "dark" ? 0.58 : 0.3;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!reduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -20) a.x = width + 20;
          if (a.x > width + 20) a.x = -20;
          if (a.y < -20) a.y = height + 20;
          if (a.y > height + 20) a.y = -20;

          const dxp = pointer.x - a.x;
          const dyp = pointer.y - a.y;
          const dp = Math.hypot(dxp, dyp);
          if (dp < 160 && dp > 0.1) {
            const pull = (1 - dp / 160) * 0.014;
            a.x -= dxp * pull;
            a.y -= dyp * pull;
          }
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (theme === "dark" ? 0.16 : 0.1);
            ctx.strokeStyle = `rgba(${theme === "dark" ? "168,85,247" : "124,58,237"},${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.globalAlpha = baseAlpha;
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!reduced && document.visibilityState === "visible") {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible" && !reduced) {
        window.cancelAnimationFrame(raf);
        raf = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    draw();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [theme, variant]);

  return (
    <div className="cosmos-layer" data-polarity={polarity} aria-hidden="true">
      <div className="cosmos-vignette" />
      <div className="plasma-beam plasma-beam-1" />
      <div className="plasma-beam plasma-beam-2" />
      {variant === "auth" && <div className="plasma-beam plasma-beam-3" />}
      <div className="dot-matrix" />

      {variant === "auth" && (
        <svg className="orbit-svg" viewBox="0 0 1000 1000" fill="none">
          <defs>
            <linearGradient id="orbA" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#00f0ff" stopOpacity="0.65" />
              <stop offset="0.5" stopColor="#a855f7" stopOpacity="0.2" />
              <stop offset="1" stopColor="#ff2d95" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="orbB" x1="1" y1="0" x2="0" y2="1">
              <stop stopColor="#ff2d95" stopOpacity="0.55" />
              <stop offset="1" stopColor="#00f0ff" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <g className="orbit-cw">
            <circle cx="500" cy="500" r="455" stroke="url(#orbA)" strokeWidth="1" strokeDasharray="8 14" />
            <circle cx="500" cy="45" r="5" fill="#00f0ff" />
            <circle cx="955" cy="500" r="4" fill="#ff2d95" />
          </g>
          <g className="orbit-ccw">
            <polygon
              points="500,120 829,310 829,690 500,880 171,690 171,310"
              stroke="url(#orbB)"
              strokeWidth="1"
              strokeDasharray="18 10"
            />
            <circle cx="500" cy="120" r="4" fill="#a855f7" />
            <circle cx="171" cy="690" r="4" fill="#00f0ff" />
          </g>
          <g className="orbit-fast">
            <circle cx="500" cy="500" r="300" stroke="url(#orbA)" strokeWidth="0.8" strokeDasharray="3 16" />
            <circle cx="800" cy="500" r="3.5" fill="#ff2d95" />
          </g>
        </svg>
      )}

      <canvas ref={canvasRef} className="absolute inset-0" />

      <div className="horizon-stage" style={{ opacity: variant === "auth" ? 1 : 0.45 }}>
        <div className="horizon-grid" />
      </div>
    </div>
  );
}
