import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "@/data/portfolioData";

const ARC = "M 60 250 Q 600 -40 1140 250";

export function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const release = () => {
      html.style.overflow = "";
    };
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .fromTo("[data-pre-line]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, 0.1)
        .fromTo("[data-pre-bar]", { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: "power1.inOut" }, 0)
        .call(() => {
          release();
          done.current();
        })
        .to(el, { opacity: 0, scale: 1.04, duration: 0.9, ease: "power2.inOut" })
        .set(el, { display: "none" });
    }, el);
    return () => {
      release();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className="preloader-sky fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
    >
      <svg
        viewBox="0 0 1200 300"
        className="silver-glow pointer-events-none absolute top-1/2 left-1/2 w-[min(1100px,120vw)] -translate-x-1/2 -translate-y-[62%]"
        aria-hidden
      >
        <path d={ARC} fill="none" stroke="var(--foreground)" strokeWidth="1.2" opacity="0.7" />
        <circle r="6" fill="var(--foreground)">
          <animateMotion dur="1.8s" repeatCount="indefinite" path={ARC} calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1" />
        </circle>
      </svg>
      <p data-pre-line className="text-luminous relative text-center font-display text-3xl font-light text-foreground opacity-0 md:text-5xl">
        {profile.preloaderLine}
      </p>
      <div className="relative mt-8 h-px w-40 overflow-hidden bg-foreground/25">
        <div data-pre-bar className="h-full origin-left scale-x-0 bg-foreground" />
      </div>
    </div>
  );
}
