import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronDown, Sparkles } from "lucide-react";
import { easterEggs, profile, scenes, sceneVideos } from "@/data/portfolioData";
import { useAudio } from "../AudioEngine";
import { useEasterEggs } from "../CustomCursor";
import { ParticleCanvas } from "../ParticleCanvas";
import { SceneBackdrop } from "../SceneBackdrop";
import { useSmooth } from "../smooth";

const THREAD =
  "M -60 330 C 150 300, 380 330, 555 375 C 640 397, 680 440, 720 470 C 760 500, 800 543, 885 565 C 980 590, 1060 540, 1050 470 C 1040 400, 980 350, 885 375 C 800 397, 760 440, 720 470 C 680 500, 640 543, 555 565 C 460 590, 380 540, 390 470 C 400 380, 520 250, 760 230 C 1000 210, 1250 300, 1500 240";

export function HeroScene({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [departing, setDeparting] = useState(false);
  const { scrollTo } = useSmooth();
  const { enable, playWhoosh, playMeteor, playRibbon } = useAudio();
  const { triggerToast, triggerMeteorBurst } = useEasterEggs();

  useEffect(() => {
    if (!ready || !ref.current) return;
    const ctx = gsap.context(() => {
      const reveal = gsap.timeline();
      reveal
        .to("[data-thread-path]", { strokeDashoffset: 0, duration: 2.8, ease: "power2.inOut" }, 0)
        .to("[data-hero-line]", { opacity: 1, y: 0, duration: 1.25, stagger: 0.18, ease: "power3.out" }, 0.45)
        .to("[data-cue]", { opacity: 1, duration: 1 }, 2.1);
      gsap.to("[data-thread-breathe]", {
        y: 10,
        scaleY: 1.05,
        transformOrigin: "50% 50%",
        duration: 4.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2.8,
      });
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  const handleBeginJourney = () => {
    if (departing) return;
    setDeparting(true);
    enable();
    playWhoosh();
    triggerMeteorBurst();

    // Let the clouds part & meteor trail flash briefly, then glide smoothly into Celestial Journey
    window.setTimeout(() => {
      scrollTo(window.innerHeight * 1.35);
    }, 380);
    window.setTimeout(() => {
      setDeparting(false);
    }, 1500);
  };

  const handleCometClick = () => {
    playMeteor();
    triggerMeteorBurst();
    triggerToast(easterEggs.cometMessage, "comet");
  };

  const handleRibbonClick = () => {
    playRibbon();
    triggerToast(easterEggs.ribbonMessage, "ribbon");
  };

  return (
    <div ref={ref} data-l="hero" className="absolute inset-0">
      <SceneBackdrop src={scenes.heroDaySky} videoSrc={sceneVideos.landingSky} tone="hero" paint="hero" priority>
        {/* Interactive Comet Easter Egg positioned over the painted sky comet */}
        <button
          type="button"
          onClick={handleCometClick}
          aria-label="Click the glowing comet for a meteor shower"
          title="Click the comet"
          style={{ left: "72%", top: "28%" }}
          className="group absolute z-20 flex size-16 -translate-1/2 cursor-pointer items-center justify-center rounded-full outline-hidden"
        >
          <span className="animate-ripple absolute inset-3 rounded-full border border-meteor-glow/75" />
          <span className="star-core size-3.5 rounded-full transition-transform duration-300 group-hover:scale-150" />
        </button>
      </SceneBackdrop>

      <ParticleCanvas kind="motes" />

      {/* Cloud-parting & meteor flash transition overlay triggered by "Begin the Journey" */}
      {departing && (
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden>
          <div className="animate-cloud-left absolute top-[12%] -left-[10%] h-[78%] w-[64%] rounded-full bg-foreground/75 blur-3xl" />
          <div className="animate-cloud-right absolute top-[16%] -right-[10%] h-[74%] w-[64%] rounded-full bg-foreground/75 blur-3xl" />
          <div
            style={{
              background: "linear-gradient(90deg, #C5E8FF, #F49BC0, #FFB36A, transparent)",
              boxShadow: "0 0 28px #C5E8FF",
            }}
            className="animate-journey-meteor absolute top-[22%] left-[48%] h-1 w-80 rounded-full"
          />
        </div>
      )}

      <div data-hero-content className="absolute inset-0">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="thread-glow pointer-events-none absolute inset-0 size-full"
          aria-hidden
        >
          <g data-thread-breathe>
            <path
              data-thread-path
              d={THREAD}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              fill="none"
              stroke="var(--thread)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              data-thread-path
              d={THREAD}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              fill="none"
              stroke="oklch(0.8 0.14 15)"
              strokeWidth="1.2"
              strokeLinecap="round"
              transform="translate(0 -1.5)"
            />
          </g>
        </svg>

        {/* Subtle clickable Red Ribbon easter egg along the thread */}
        <button
          type="button"
          onClick={handleRibbonClick}
          aria-label="Inspect the red thread of destiny"
          title="The Red Thread (Musubi)"
          className="group absolute top-[26%] left-[20%] z-20 hidden cursor-pointer items-center gap-1.5 rounded-full border border-thread/45 bg-glass/55 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-foreground/85 uppercase backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-thread hover:bg-thread/20 md:inline-flex"
        >
          <span className="size-1.5 rounded-full bg-thread shadow-[0_0_8px_var(--thread)]" />
          Musubi
        </button>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p
            data-hero-line
            className="text-luminous translate-y-6 text-[11px] font-medium tracking-[0.42em] text-meteor-glow uppercase opacity-0 md:text-xs"
          >
            {profile.introLine}
          </p>
          <h1
            data-hero-line
            className="text-luminous mt-3 translate-y-6 font-display text-6xl leading-none font-light text-foreground opacity-0 md:text-8xl"
          >
            {profile.name}
          </h1>
          <p
            data-hero-line
            className="text-luminous mt-4 max-w-2xl translate-y-6 font-display text-2xl font-light text-foreground italic opacity-0 md:text-4xl"
          >
            {profile.tagline}
          </p>
          <p
            data-hero-line
            className="text-luminous mt-3 max-w-xl translate-y-6 text-xs tracking-wide text-foreground/85 opacity-0 md:text-sm"
          >
            {profile.subTagline}
          </p>

          <div data-hero-line className="mt-8 translate-y-6 opacity-0">
            <button
              type="button"
              onClick={handleBeginJourney}
              className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-meteor-glow/55 bg-glass/65 px-7 py-3 text-sm font-medium tracking-wider text-foreground shadow-[0_0_32px_rgba(197,232,255,0.35)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:bg-thread/85 hover:shadow-[0_0_40px_rgba(225,29,72,0.55)]"
            >
              <Sparkles className="size-4 text-meteor-glow transition-transform duration-300 group-hover:rotate-12 group-hover:text-foreground" />
              <span>Begin the Journey</span>
            </button>
          </div>
        </div>

        <div
          data-cue
          className="pointer-events-none absolute inset-x-0 bottom-7 flex flex-col items-center gap-1.5 text-foreground/75 opacity-0"
        >
          <span className="text-[10px] tracking-[0.38em] uppercase">Scroll to Explore</span>
          <ChevronDown className="animate-cue size-4" />
        </div>
      </div>
    </div>
  );
}
