import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";
import type { PaintVariant, SceneTone } from "@/data/portfolioData";

/** An image that quietly disappears when its file is missing, revealing the painted fallback. */
export function SafeImg(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return null;
  return <img ref={ref} alt="" decoding="async" {...props} onError={() => setFailed(true)} />;
}

/**
 * Scroll-scrubbed Google Flow video layer.
 * - Never auto-plays or loops; GSAP ScrollTrigger drives currentTime from scroll motion.
 * - Gracefully disappears if the .mp4 file is not yet placed in public/scenes/videos/.
 */
const videoBlobCache = new Map<string, string>();
let preloadQueue: Promise<void> = Promise.resolve();

function loadVideoQueued(src: string): Promise<string> {
  const cached = videoBlobCache.get(src);
  if (cached) return Promise.resolve(cached);

  const task = preloadQueue.then(async () => {
    const existing = videoBlobCache.get(src);
    if (existing) return existing;

    const res = await fetch(src);
    if (!res.ok) throw new Error(`Video not found: ${src}`);
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    videoBlobCache.set(src, objectUrl);
    return objectUrl;
  });

  // Keep the queue moving even if one video file is missing
  preloadQueue = task.then(
    () => undefined,
    () => undefined,
  );

  return task;
}

export function SafeVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(() => videoBlobCache.get(src) ?? null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const cached = videoBlobCache.get(src);
    if (cached) {
      setBlobUrl(cached);
      setFailed(false);
      return;
    }

    setFailed(false);
    setReady(false);
    setBlobUrl(null);

    loadVideoQueued(src)
      .then((url) => {
        if (active) setBlobUrl(url);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [src]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !blobUrl || failed) return;

    video.muted = true;
    video.defaultMuted = true;
    video.pause();

    if (video.readyState >= 2) {
      setReady(true);
    }
  }, [blobUrl, failed]);

  if (failed) return null;

  return (
    <video
      ref={ref}
      data-scrub-video
      src={blobUrl ?? undefined}
      poster={poster}
      muted
      playsInline
      preload="auto"
      aria-hidden
      onLoadedData={() => {
        ref.current?.pause();
        setReady(true);
      }}
      onCanPlay={() => {
        ref.current?.pause();
        setReady(true);
      }}
      onError={() => setFailed(true)}
      className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 ${
        ready ? "opacity-100" : "opacity-0"
      } ${className ?? ""}`}
    />
  );
}

interface PaintConfig {
  sun?: [number, number];
  comet?: boolean;
  clouds: "big" | "wisps" | "none";
  mountains?: boolean;
}

const PAINT: Record<PaintVariant, PaintConfig> = {
  hero: { comet: true, clouds: "big", mountains: true },
  night: { comet: true, clouds: "wisps", mountains: true },
  figureClose: { sun: [1380, 680], clouds: "wisps", mountains: true },
  figureMid: { sun: [1460, 610], clouds: "wisps", mountains: true },
  figureWide: { sun: [1340, 690], clouds: "wisps", mountains: true },
  city: { sun: [255, 440], clouds: "wisps", mountains: true },
  rail: { clouds: "big", mountains: true },
  sakura: { sun: [560, 510], clouds: "wisps", mountains: true },
  milkyway: { clouds: "none", mountains: true },
  sky: { clouds: "big" },
  crater: { sun: [650, 455], comet: true, clouds: "wisps", mountains: true },
};

const SKYLINE: [number, number, number][] = [
  [760, 40, 120],
  [820, 44, 150],
  [900, 56, 190],
  [1085, 50, 200],
  [1150, 34, 240],
  [1180, 80, 300],
  [1295, 52, 230],
  [1370, 74, 330],
  [1445, 62, 340],
  [1455, 110, 200],
  [1545, 100, 460],
  [1650, 92, 340],
  [1760, 46, 230],
  [1830, 60, 180],
];

/** Hand-painted SVG scene shown beneath every artwork or video slot. */
export function PaintedScene({ variant }: { variant: PaintVariant }) {
  const cfg = PAINT[variant];
  return (
    <svg
      viewBox="0 0 1920 1088"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      aria-hidden
    >
      <defs>
        <filter id="paint-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="paint-soft" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
        <linearGradient id="paint-comet" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--aura)" stopOpacity="0" />
          <stop offset="0.45" stopColor="#F49BC0" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--foreground)" />
        </linearGradient>
        <linearGradient id="paint-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--paint-cloud)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--paint-cloud)" />
        </linearGradient>
      </defs>

      {variant === "milkyway" && (
        <g>
          <g filter="url(#paint-soft)" opacity="0.75" transform="rotate(-38 1100 420)">
            <ellipse cx="1100" cy="420" rx="900" ry="120" fill="var(--paint-cloud)" />
            <ellipse cx="1000" cy="440" rx="520" ry="60" fill="var(--aura)" opacity="0.55" />
            <ellipse cx="1320" cy="400" rx="360" ry="46" fill="var(--beacon)" opacity="0.4" />
          </g>
          <circle cx="270" cy="155" r="58" fill="var(--beacon)" filter="url(#paint-soft)" opacity="0.5" />
          <path d="M300 100 A62 62 0 1 0 320 200 A50 50 0 1 1 300 100 Z" fill="var(--silver)" />
        </g>
      )}

      {cfg.sun && (
        <g>
          <circle cx={cfg.sun[0]} cy={cfg.sun[1]} r="210" fill="var(--beacon)" filter="url(#paint-soft)" opacity="0.85" />
          <circle cx={cfg.sun[0]} cy={cfg.sun[1]} r="34" fill="var(--foreground)" />
        </g>
      )}

      {cfg.clouds === "big" && (
        <g fill="var(--paint-cloud)" filter="url(#paint-blur)">
          <ellipse cx="250" cy="560" rx="330" ry="250" />
          <ellipse cx="360" cy="280" rx="190" ry="210" />
          <ellipse cx="560" cy="660" rx="260" ry="150" />
          <ellipse cx="900" cy="740" rx="300" ry="80" />
          <ellipse cx="1700" cy="600" rx="200" ry="170" />
          <ellipse cx="1500" cy="730" rx="280" ry="90" />
          <ellipse cx="1180" cy="760" rx="220" ry="60" />
          {variant === "sky" && (
            <>
              <ellipse cx="500" cy="960" rx="620" ry="210" />
              <ellipse cx="1450" cy="1000" rx="560" ry="190" />
              <ellipse cx="960" cy="560" rx="260" ry="60" />
            </>
          )}
        </g>
      )}
      {cfg.clouds === "wisps" && (
        <g fill="var(--paint-cloud)" filter="url(#paint-blur)">
          <ellipse cx="320" cy="210" rx="340" ry="46" />
          <ellipse cx="900" cy="150" rx="300" ry="36" />
          <ellipse cx="1500" cy="260" rx="380" ry="52" />
          <ellipse cx="1150" cy="400" rx="300" ry="38" />
          <ellipse cx="520" cy="430" rx="260" ry="34" />
          <ellipse cx="1700" cy="500" rx="240" ry="30" />
        </g>
      )}

      {cfg.comet && (
        <g>
          <path d="M1900 20 L1380 305" stroke="url(#paint-comet)" strokeWidth="26" strokeLinecap="round" opacity="0.4" filter="url(#paint-blur)" />
          <path d="M1900 20 L1380 305" stroke="url(#paint-comet)" strokeWidth="7" strokeLinecap="round" />
          <circle cx="1380" cy="305" r="26" fill="var(--aura)" filter="url(#paint-blur)" />
          <circle cx="1380" cy="305" r="8" fill="var(--foreground)" />
        </g>
      )}

      {cfg.mountains && (
        <g>
          <path
            d="M0 860 L140 810 L300 850 L430 790 L600 850 L760 800 L980 770 L1150 840 L1330 790 L1520 840 L1700 780 L1920 840 L1920 1088 L0 1088 Z"
            fill="var(--paint-far)"
            opacity="0.85"
          />
          {variant === "sakura" && (
            <g>
              <path d="M900 800 L1250 420 L1560 180 L1800 420 L1920 480 L1920 900 L900 900 Z" fill="var(--paint-far)" />
              <path d="M1380 320 L1560 180 L1720 340 L1640 320 L1580 380 L1520 320 L1450 370 Z" fill="var(--foreground)" opacity="0.9" />
            </g>
          )}
          <rect x="0" y="760" width="1920" height="130" fill="url(#paint-haze)" opacity="0.5" />
          <path
            d="M0 960 L220 900 L460 950 L700 990 L900 1030 L1200 1010 L1480 950 L1720 910 L1920 950 L1920 1088 L0 1088 Z"
            fill="var(--paint-near)"
          />
        </g>
      )}

      {variant === "city" && (
        <g>
          {SKYLINE.map(([x, bw, bh]) => (
            <g key={x}>
              <rect x={x} y={560 - bh} width={bw} height={bh + 60} fill="var(--paint-near)" />
              {Array.from({ length: Math.floor(bh / 34) }, (_, row) => (
                <rect
                  key={row}
                  x={x + 8 + ((row * 17) % Math.max(8, bw - 24))}
                  y={572 - bh + row * 34}
                  width="10"
                  height="12"
                  fill="var(--beacon)"
                  opacity={0.35 + ((row * 7) % 5) / 8}
                />
              ))}
            </g>
          ))}
          <path d="M0 600 L1920 560 L1920 1088 L0 1088 Z" fill="var(--paint-near)" />
          <path d="M0 620 L640 590 L640 640 L0 700 Z" fill="var(--beacon)" opacity="0.35" />
          <path d="M1440 540 C1380 640 1100 780 520 960" stroke="var(--glass)" strokeWidth="46" fill="none" />
          <path d="M1440 540 C1380 640 1100 780 520 960" stroke="var(--beacon)" strokeWidth="5" fill="none" opacity="0.85" />
          {Array.from({ length: 44 }, (_, i) => (
            <rect
              key={i}
              x={(i * 211) % 1900}
              y={640 + ((i * 97) % 420)}
              width="14"
              height="10"
              fill="var(--beacon)"
              opacity={0.3 + ((i * 3) % 6) / 10}
            />
          ))}
        </g>
      )}

      {variant === "rail" && (
        <g>
          <path d="M0 620 L1920 620 L1920 1088 L0 1088 Z" fill="var(--paint-near)" />
          <path d="M930 565 L990 565 L1700 1088 L220 1088 Z" fill="var(--ink)" opacity="0.75" />
          {Array.from({ length: 12 }, (_, i) => {
            const k = Math.pow((i + 1) / 12, 2.1);
            const y = 565 + k * 523;
            const half = 34 + k * 640;
            return <rect key={i} x={960 - half} y={y} width={half * 2} height={4 + k * 26} fill="var(--paint-far)" opacity="0.7" />;
          })}
          <path d="M950 565 L560 1088" stroke="var(--silver)" strokeWidth="12" />
          <path d="M970 565 L1360 1088" stroke="var(--silver)" strokeWidth="12" />
          {[330, 1705].map((x) => (
            <g key={x}>
              <rect x={x - 12} y="180" width="24" height="560" fill="var(--glass)" />
              <path d={`M${x - 70} 190 L${x + 70} 300 M${x + 70} 190 L${x - 70} 300`} stroke="var(--beacon)" strokeWidth="26" />
              <rect x={x - 80} y="296" width="160" height="76" rx="12" fill="var(--glass)" />
            </g>
          ))}
          <g fill="oklch(0.86 0.08 350)" filter="url(#paint-blur)">
            <ellipse cx="180" cy="160" rx="340" ry="190" />
            <ellipse cx="480" cy="90" rx="240" ry="110" />
            <ellipse cx="90" cy="400" rx="170" ry="130" />
          </g>
        </g>
      )}

      {variant === "sakura" && (
        <g>
          <path d="M-20 60 C200 120 420 60 700 150" stroke="var(--glass)" strokeWidth="22" fill="none" />
          <g fill="oklch(0.84 0.1 350)" filter="url(#paint-blur)">
            <ellipse cx="160" cy="180" rx="300" ry="200" />
            <ellipse cx="520" cy="130" rx="280" ry="120" />
            <ellipse cx="820" cy="170" rx="160" ry="70" />
            <ellipse cx="140" cy="560" rx="230" ry="260" />
            <ellipse cx="300" cy="880" rx="260" ry="200" />
          </g>
        </g>
      )}

      {variant === "figureClose" && (
        <g>
          <path d="M-40 1088 L-40 360 C40 60 420 -40 640 120 C800 240 800 520 740 700 C720 760 640 780 600 760 L640 880 C760 900 820 980 840 1088 Z" fill="var(--glass)" />
          <path d="M40 300 C150 230 260 240 350 300" stroke="var(--thread)" strokeWidth="26" fill="none" strokeLinecap="round" />
          <path d="M180 270 C120 400 110 470 90 560 M200 270 C200 400 170 480 150 560" stroke="var(--thread)" strokeWidth="20" fill="none" strokeLinecap="round" />
        </g>
      )}

      {variant === "figureMid" && (
        <g>
          <path d="M0 900 C300 820 700 880 1000 1088 L0 1088 Z" fill="var(--glass)" />
          <circle cx="560" cy="330" r="74" fill="var(--glass)" />
          <path d="M450 470 C470 400 650 400 680 470 L740 900 L400 900 Z" fill="var(--glass)" />
          <path d="M610 290 C900 360 1050 520 1300 380 C1500 270 1700 300 1900 500" stroke="var(--thread)" strokeWidth="64" fill="none" strokeLinecap="round" opacity="0.92" />
        </g>
      )}

      {variant === "figureWide" && (
        <g>
          <ellipse cx="960" cy="560" rx="760" ry="330" stroke="var(--thread)" strokeWidth="46" fill="none" transform="rotate(-12 960 560)" opacity="0.9" />
          <ellipse cx="960" cy="520" rx="480" ry="200" stroke="var(--thread)" strokeWidth="30" fill="none" transform="rotate(10 960 520)" opacity="0.85" />
          <ellipse cx="960" cy="600" rx="250" ry="100" stroke="var(--thread)" strokeWidth="20" fill="none" transform="rotate(-6 960 600)" />
          <path d="M700 1088 C800 900 1120 900 1220 1088 Z" fill="var(--glass)" />
          <circle cx="960" cy="470" r="38" fill="var(--glass)" />
          <path d="M905 540 C920 500 1000 500 1015 540 L1050 900 L870 900 Z" fill="var(--glass)" />
        </g>
      )}

      {variant === "crater" && (
        <g>
          <ellipse cx="1020" cy="640" rx="420" ry="110" fill="var(--paint-far)" />
          <ellipse cx="1020" cy="640" rx="400" ry="96" fill="oklch(0.42 0.11 265)" />
          <path d="M-20 520 C300 600 420 900 900 930 C1300 950 1500 800 1940 960" stroke="var(--thread)" strokeWidth="58" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

interface SceneBackdropProps {
  src: string;
  /** Optional Google Flow 16:9 .mp4/.webm video for this scene. */
  videoSrc?: string;
  tone: SceneTone;
  paint: PaintVariant;
  /** True only for the first image a visitor sees. */
  priority?: boolean;
  /** Overlays glued to the artwork (hotspots, lights, the train). */
  children?: ReactNode;
}

/** Full-bleed scene: painted fallback -> static image -> scroll-scrubbed Google Flow video. */
export function SceneBackdrop({ src, videoSrc, tone, paint, priority = false, children }: SceneBackdropProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div data-zoom className={`scene-fallback scene-${tone} absolute inset-0 will-change-transform`}>
        <div className="cover-box">
          <PaintedScene variant={paint} />
          <SafeImg
            src={src}
            width={1920}
            height={1088}
            fetchPriority={priority ? "high" : "low"}
            className="absolute inset-0 size-full object-cover"
          />
          {videoSrc && <SafeVideo src={videoSrc} poster={src} />}
          {children}
        </div>
      </div>
    </div>
  );
}