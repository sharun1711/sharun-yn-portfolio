import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Sparkles, X } from "lucide-react";

interface EasterEggContextValue {
  triggerToast: (message: string, variant?: "comet" | "ribbon") => void;
  triggerMeteorBurst: () => void;
}

const EasterEggCtx = createContext<EasterEggContextValue>({
  triggerToast: () => {},
  triggerMeteorBurst: () => {},
});

export const useEasterEggs = () => useContext(EasterEggCtx);

interface BurstMeteor {
  id: number;
  top: number;
  left: number;
  delay: number;
  color: string;
}

export function InteractiveChrome({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ text: string; variant: "comet" | "ribbon" } | null>(null);
  const [bursts, setBursts] = useState<BurstMeteor[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const triggerToast = useCallback((text: string, variant: "comet" | "ribbon" = "comet") => {
    setToast({ text, variant });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 5200);
  }, []);

  const triggerMeteorBurst = useCallback(() => {
    const colors = ["#C5E8FF", "#F49BC0", "#FFB36A", "#F4F8FF", "#65B9ED"];
    const base = Date.now();
    const next: BurstMeteor[] = Array.from({ length: 7 }, (_, i) => ({
      id: base + i,
      top: 6 + i * 11,
      left: 35 + ((i * 19) % 55),
      delay: i * 95,
      color: colors[i % colors.length],
    }));
    setBursts(next);
    window.setTimeout(() => setBursts([]), 1900);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const value = useMemo(
    () => ({ triggerToast, triggerMeteorBurst }),
    [triggerToast, triggerMeteorBurst],
  );

  return (
    <EasterEggCtx.Provider value={value}>
      <ScrollProgressBar />
      <CustomCursor />
      {children}

      {/* Special comet meteor shower burst overlay */}
      {bursts.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[75] overflow-hidden" aria-hidden>
          {bursts.map((m) => (
            <span
              key={m.id}
              style={{
                top: `${m.top}%`,
                left: `${m.left}%`,
                animationDelay: `${m.delay}ms`,
                background: `linear-gradient(90deg, ${m.color}, transparent)`,
                boxShadow: `0 0 18px ${m.color}`,
              }}
              className="animate-journey-meteor absolute h-0.5 w-52 rounded-full"
            />
          ))}
        </div>
      )}

      {/* Hidden easter egg message toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="glass-panel animate-in fade-in slide-in-from-bottom-4 fixed bottom-20 left-1/2 z-[80] flex max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-3 text-sm text-foreground shadow-2xl duration-300 md:bottom-8"
        >
          <Sparkles
            className={`size-4 shrink-0 ${toast.variant === "ribbon" ? "text-thread" : "text-meteor-glow"}`}
          />
          <p className="leading-snug text-foreground/90">{toast.text}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss message"
            className="ml-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground/60 hover:bg-foreground/10 hover:text-foreground"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}
    </EasterEggCtx.Provider>
  );
}

/** Thin luminous scroll progress thread along the top edge of the viewport. */
function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      el.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-foreground/10">
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0 bg-linear-to-r from-sky-anime via-thread to-golden-orange shadow-[0_0_10px_var(--thread)]"
      />
    </div>
  );
}

/** Custom glowing cursor with subtle trailing aura on desktop pointer devices. */
function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;
    setActive(true);

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let hx = tx;
    let hy = ty;
    let hoveringInteractive = false;
    let visible = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      visible = true;
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(target?.closest("a, button, input, textarea, [role='button']"));
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      hx += (tx - hx) * 0.18;
      hy += (ty - hy) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%) scale(${hoveringInteractive ? 1.45 : 1})`;
      }
      if (haloRef.current) {
        haloRef.current.style.opacity = visible ? (hoveringInteractive ? "0.85" : "0.45") : "0";
        haloRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%) scale(${hoveringInteractive ? 1.65 : 1})`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!active) return null;

  return (
    <>
      <div
        ref={haloRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[90] size-9 rounded-full border border-meteor-glow/55 bg-meteor-glow/10 opacity-0 shadow-[0_0_24px_rgba(197,232,255,0.45)] transition-[border-color,background-color] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[91] size-2 rounded-full bg-foreground opacity-0 shadow-[0_0_12px_2px_rgba(197,232,255,0.95)] will-change-transform"
      />
    </>
  );
}
