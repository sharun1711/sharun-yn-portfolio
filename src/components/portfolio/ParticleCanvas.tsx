import { useEffect, useRef } from "react";
import gsap from "gsap";
import { scrollState } from "./smooth";

type Kind = "motes" | "stars" | "petals" | "sakura" | "shooting";

const COUNTS: Record<Kind, number> = { motes: 60, stars: 140, petals: 70, sakura: 36, shooting: 3 };

interface Particle {
  x: number;
  y: number;
  r: number;
  s: number;
  a: number;
  wait: number;
  prog: number;
}

/** Ambient canvas layer. Pauses itself whenever its scene is hidden. */
export function ParticleCanvas({ kind, className }: { kind: Kind; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, w * dpr);
      canvas.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const particles: Particle[] = Array.from({ length: COUNTS[kind] }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random(),
      s: Math.random(),
      a: Math.random() * Math.PI * 2,
      wait: Math.random() * 5,
      prog: -1,
    }));

    const isHidden = () => {
      let node: HTMLElement | null = canvas;
      while (node) {
        if (node.style.visibility === "hidden") return true;
        node = node.parentElement;
      }
      return false;
    };

    let t = 0;
    const frame = (_time: number, delta: number) => {
      if (w === 0 || isHidden()) return;
      const dt = Math.min(delta, 50) / 1000;
      t += dt;
      ctx.clearRect(0, 0, w, h);

      if (kind === "motes") {
        for (const p of particles) {
          p.y -= dt * (0.006 + p.s * 0.012);
          p.x += dt * 0.006 * (p.r - 0.3);
          if (p.y < -0.02) p.y = 1.02;
          if (p.x > 1.02) p.x = -0.02;
          const alpha = 0.2 + 0.6 * Math.abs(Math.sin(t * (0.5 + p.s) + p.a));
          const radius = 0.8 + p.r * 2.2;
          ctx.fillStyle = `rgba(255,255,255,${alpha * 0.16})`;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, radius * 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255,255,255,${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (kind === "stars") {
        for (const p of particles) {
          const alpha = 0.15 + 0.85 * Math.abs(Math.sin(t * (0.4 + p.s * 1.5) + p.a));
          ctx.fillStyle = `rgba(225,238,255,${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, 0.5 + p.r * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (kind === "petals") {
        const speed = Math.min(Math.abs(scrollState.velocity), 80) * 0.03;
        const cx = w / 2;
        const cy = h * 0.52;
        const reach = Math.max(w, h) * 0.6;
        ctx.globalCompositeOperation = "lighter";
        particles.forEach((p, index) => {
          p.a += dt * (0.12 + p.s * 0.3 + speed);
          const orbit = (0.1 + p.r * 0.62) * reach;
          const depth = (Math.sin(p.a) + 1) / 2;
          const x = cx + Math.cos(p.a) * orbit;
          const y = cy + Math.sin(p.a) * orbit * 0.42 + Math.sin(t + p.wait * 3) * 12;
          if (index % 3 === 0) {
            const glow = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + p.wait));
            ctx.fillStyle = `rgba(255,205,160,${glow * 0.25})`;
            ctx.beginPath();
            ctx.arc(x, y, 7 + depth * 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = `rgba(255,235,210,${glow})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.4 + depth * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const size = 3 + depth * 8;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(p.a * 2 + t * (0.4 + p.s));
            ctx.fillStyle = `rgba(225,29,72,${0.45 + depth * 0.45})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, size, size * 0.45, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        });
        ctx.globalCompositeOperation = "source-over";
      } else if (kind === "sakura") {
        for (const p of particles) {
          p.y += dt * (0.035 + p.s * 0.05);
          p.x += dt * (0.02 + 0.03 * Math.sin(t * 0.8 + p.a));
          if (p.y > 1.04) {
            p.y = -0.04;
            p.x = Math.random();
          }
          if (p.x > 1.04) p.x = -0.04;
          const size = 3.5 + p.r * 5.5;
          ctx.save();
          ctx.translate(p.x * w, p.y * h);
          ctx.rotate(t * (0.5 + p.s) + p.a);
          ctx.fillStyle = `rgba(255,${185 + p.r * 40},${205 + p.r * 30},${0.55 + p.s * 0.4})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, size, size * (0.4 + 0.3 * Math.abs(Math.sin(t + p.a))), 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        for (const p of particles) {
          if (p.prog < 0) {
            p.wait -= dt;
            if (p.wait <= 0) {
              p.prog = 0;
              p.x = 0.35 + Math.random() * 0.7;
              p.y = Math.random() * 0.35;
            }
            continue;
          }
          p.prog += dt * 0.9;
          if (p.prog >= 1) {
            p.prog = -1;
            p.wait = 2.5 + Math.random() * 6;
            continue;
          }
          const travel = Math.min(w, h) * 0.55;
          const hx = p.x * w - p.prog * travel;
          const hy = p.y * h + p.prog * travel * 0.45;
          const tail = 90 + p.r * 80;
          const fade = Math.sin(p.prog * Math.PI);
          const gradient = ctx.createLinearGradient(hx, hy, hx + tail, hy - tail * 0.45);
          gradient.addColorStop(0, `rgba(255,255,255,${fade})`);
          gradient.addColorStop(1, "rgba(160,200,255,0)");
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(hx + tail, hy - tail * 0.45);
          ctx.stroke();
        }
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced && kind !== "shooting") frame(0, 16);
    if (!reduced) gsap.ticker.add(frame);

    return () => {
      gsap.ticker.remove(frame);
      observer.disconnect();
    };
  }, [kind]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 size-full ${className ?? ""}`}
    />
  );
}
