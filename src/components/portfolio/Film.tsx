import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { easterEggs, projects, scenes, sceneVideos } from "@/data/portfolioData";
import { useAudio } from "./AudioEngine";
import { useEasterEggs } from "./CustomCursor";
import { ParticleCanvas } from "./ParticleCanvas";
import { SceneBackdrop } from "./SceneBackdrop";
import { AboutScene } from "./scenes/AboutScene";
import { CharacterScene, MistReveal } from "./scenes/CharacterScene";
import { EducationScene } from "./scenes/EducationScene";
import { ExperienceScene } from "./scenes/ExperienceScene";
import { HeroScene } from "./scenes/HeroScene";
import { NightScene } from "./scenes/NightScene";
import { SkillsScene } from "./scenes/SkillsScene";
import { FILM_LENGTH } from "./timeline";

const RIBBON = "M -80 960 C 220 900, 380 640, 640 600 C 900 560, 940 380, 1160 300 C 1300 250, 1400 120, 1540 -40";

/**
 * The whole story as one pinned, scroll-scrubbed timeline.
 * Every time below is in screen-heights of scroll, matching timeline.ts.
 */
export function Film({ ready }: { ready: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const { playRibbon } = useAudio();
  const { triggerToast } = useEasterEggs();

  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const L = (name: string) => `[data-l="${name}"]`;
      const zoom = (name: string) => `${L(name)} [data-zoom]`;
      const stage = (name: string) => `[data-stage="${name}"]`;

      gsap.set("[data-l]:not([data-l='hero'])", { autoAlpha: 0 });
      gsap.set("[data-sky]", { autoAlpha: 0 });
      gsap.set("[data-night-text]", { opacity: 0, y: 24 });
      gsap.set(zoom("night"), { scale: 1.25 });
      gsap.set("[data-bloom]", { scale: 0.15 });
      gsap.set("[data-solid]", { opacity: 0 });
      gsap.set(`${stage("a")} [data-zoom]`, { scale: 1.18 });
      gsap.set(`${stage("b")} [data-zoom]`, { scale: 1.12 });
      gsap.set(`${stage("c")} [data-zoom]`, { scale: 1.1 });
      gsap.set([stage("b"), stage("c")], { opacity: 0 });
      gsap.set("[data-char-text]", { opacity: 0, y: 20 });
      gsap.set("[data-mist-text]", { opacity: 0 });
      gsap.set(zoom("about"), { scale: 1.14 });
      gsap.set("[data-train]", { scale: 0.12, opacity: 0 });
      gsap.set(zoom("edu"), { scale: 1.08, xPercent: 3 });
      gsap.set(L("skills"), { "--wipe": 0 });
      gsap.set("[data-sky] [data-zoom]", { scale: 1.2, yPercent: -8 });
      gsap.set("[data-ribbon-text]", { opacity: 0, y: 30 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "[data-film]",
          start: "top top",
          end: () => `+=${FILM_LENGTH * window.innerHeight}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1 · Hero flies into the clouds, night sky settles
      tl.to("[data-hero-content]", { yPercent: -14, opacity: 0, duration: 0.8 }, 0)
        .to(zoom("hero"), { scale: 1.38, duration: 1.6 }, 0)
        .to(L("night"), { autoAlpha: 1, duration: 0.9 }, 0.7)
        .to(zoom("night"), { scale: 1, duration: 1.2 }, 0.7)
        .set(L("hero"), { autoAlpha: 0 }, 1.6)
        .to("[data-night-text]", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.1)
        .to("[data-night-thread]", { strokeDashoffset: 0, duration: 0.8 }, 1.15);

      // 2 · Night sky rushes inward into a white flash
      tl.to(zoom("night"), { scale: 1.45, duration: 0.65, ease: "power2.in" }, 2.0)
        .to("[data-night-text]", { opacity: 0, duration: 0.3 }, 2.05)
        .set(L("flash"), { autoAlpha: 1 }, 2.0)
        .to("[data-bloom]", { scale: 1, duration: 0.6, ease: "power2.in" }, 2.0)
        .to("[data-solid]", { opacity: 1, duration: 0.3 }, 2.3)
        .set(L("char"), { autoAlpha: 1 }, 2.6)
        .set([L("night"), L("flash")], { autoAlpha: 0 }, 2.62);

      // 3 · Character sequence: pull-back across three frames
      tl.to("[data-char-white]", { opacity: 0, duration: 0.45 }, 2.62)
        .to(`${stage("a")} [data-zoom]`, { scale: 1.05, duration: 1.3 }, 2.6)
        .to('[data-char-text="a"]', { opacity: 1, y: 0, duration: 0.3 }, 2.95)
        .to('[data-char-text="a"]', { opacity: 0, y: -20, duration: 0.3 }, 3.45)
        .to(stage("b"), { opacity: 1, duration: 0.35 }, 3.6)
        .to(`${stage("b")} [data-zoom]`, { scale: 1, duration: 1.3 }, 3.6)
        .to('[data-char-text="b"]', { opacity: 1, y: 0, duration: 0.3 }, 3.95)
        .to('[data-char-text="b"]', { opacity: 0, y: -20, duration: 0.3 }, 4.5)
        .to(stage("c"), { opacity: 1, duration: 0.35 }, 4.7)
        .to(`${stage("c")} [data-zoom]`, { scale: 1, duration: 1.2 }, 4.7);

      // White mist, the brushstroke, and the city behind it
      tl.to(L("mist"), { autoAlpha: 0.96, duration: 0.35 }, 5.5)
        .to("[data-mist-text]", { opacity: 1, duration: 0.3 }, 5.75)
        .to("[data-brush]", { strokeDashoffset: 0, duration: 0.5, ease: "power1.inOut" }, 5.75)
        .set(L("about"), { autoAlpha: 1 }, 6.2)
        .set(L("char"), { autoAlpha: 0 }, 6.22)
        .to("[data-brush-wrap]", { xPercent: -170, duration: 0.5, ease: "power2.in" }, 6.3)
        .to("[data-mist-text]", { opacity: 0, duration: 0.3 }, 6.35)
        .to(L("mist"), { autoAlpha: 0, duration: 0.45 }, 6.4)
        .to(zoom("about"), { scale: 1, duration: 0.65, ease: "power1.out" }, 6.25);

      // 4 -> 5 · City pushes forward into the railway crossing
      tl.to(zoom("about"), { scale: 1.15, duration: 0.6, ease: "power1.in" }, 7.5)
        .to(`${L("about")} [data-ui]`, { opacity: 0, duration: 0.3 }, 7.5)
        .to(L("exp"), { autoAlpha: 1, duration: 0.5 }, 7.65)
        .set(L("about"), { autoAlpha: 0 }, 8.15);

      // 5 · The train comes through
      tl.to(`${L("exp")} [data-ui]`, { autoAlpha: 0, duration: 0.35 }, 9.3)
        .to("[data-train]", { opacity: 1, duration: 0.12 }, 9.35)
        .to("[data-train]", { scale: 2.4, yPercent: 8, duration: 0.95, ease: "power2.in" }, 9.35)
        .to("[data-train]", { filter: "blur(5px)", duration: 0.4 }, 9.9)
        .to(L("edu"), { autoAlpha: 1, duration: 0.4 }, 10.05)
        .set(L("exp"), { autoAlpha: 0 }, 10.45);

      // 6 · Window-seat pan, then the dusk-to-midnight dissolve
      tl.to(zoom("edu"), { scale: 1, xPercent: 0, duration: 1.6 }, 10.05)
        .to(`${L("edu")} [data-ui]`, { opacity: 0, duration: 0.35 }, 11.4)
        .set(L("skills"), { autoAlpha: 1 }, 11.5)
        .to(L("skills"), { "--wipe": 1, duration: 0.7 }, 11.5)
        .set(L("edu"), { autoAlpha: 0 }, 12.2);

      // 7 -> 8 · Rise out of the night into the daytime sky and its ribbon
      tl.set("[data-sky]", { autoAlpha: 1 }, 13.1)
        .to(`${L("skills")} [data-ui]`, { opacity: 0, duration: 0.3 }, 13.1)
        .to(L("skills"), { yPercent: 45, autoAlpha: 0, duration: 0.9, ease: "power1.inOut" }, 13.2)
        .to("[data-sky] [data-zoom]", { scale: 1, yPercent: 0, duration: 1.6, ease: "power1.out" }, 13.2)
        .set(L("ribbon"), { autoAlpha: 1 }, 13.6)
        .to("[data-ribbon-path]", { strokeDashoffset: 0, duration: 1, ease: "power1.inOut" }, 13.7)
        .to("[data-ribbon-text]", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 14.3);

      // Sync each Google Flow video strictly to scroll motion (plays once across its scene)
      const bindScrubVideo = (selector: string, start: number, duration: number) => {
        const video = root.current?.querySelector<HTMLVideoElement>(`${selector} [data-scrub-video]`);
        if (!video) return;

        const proxy = { p: 0 };
        let pendingTarget: number | null = null;

        const applyFrame = () => {
          if (!video.duration || Number.isNaN(video.duration)) return;
          const target = Math.min(video.duration - 0.04, Math.max(0, proxy.p * video.duration));
          if (video.seeking) {
            pendingTarget = target;
            return;
          }
          if (Math.abs(video.currentTime - target) > 0.015) {
            video.currentTime = target;
          }
        };

        const onSeeked = () => {
          if (pendingTarget !== null && Math.abs(video.currentTime - pendingTarget) > 0.015) {
            const next = pendingTarget;
            pendingTarget = null;
            video.currentTime = next;
          } else {
            pendingTarget = null;
          }
        };

        video.addEventListener("loadedmetadata", applyFrame);
        video.addEventListener("seeked", onSeeked);
        cleanups.push(() => {
          video.removeEventListener("loadedmetadata", applyFrame);
          video.removeEventListener("seeked", onSeeked);
        });

        tl.to(
          proxy,
          {
            p: 1,
            duration,
            ease: "none",
            onUpdate: applyFrame,
          },
          start,
        );
      };

      bindScrubVideo(L("hero"), 0, 1.6);
      bindScrubVideo(L("night"), 0.7, 1.92);
      bindScrubVideo(stage("b"), 3.6, 1.45);
      bindScrubVideo(L("about"), 6.2, 1.95);
      bindScrubVideo(L("exp"), 7.65, 2.8);
      bindScrubVideo(L("skills"), 11.5, 2.6);
      bindScrubVideo("[data-sky]", 13.1, 1.9);

      tl.set({}, {}, FILM_LENGTH);
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const handleRibbonClick = () => {
    playRibbon();
    triggerToast(easterEggs.ribbonMessage, "ribbon");
  };

  return (
    <div ref={root}>
      <div data-sky className="pointer-events-none invisible fixed inset-0 z-0">
        <SceneBackdrop src={scenes.redRibbonSky} videoSrc={sceneVideos.redRibbon} tone="day" paint="sky" />
        <ParticleCanvas kind="motes" />
      </div>
      <section data-film id="story" className="relative z-10 h-dvh w-full overflow-hidden">
        <HeroScene ready={ready} />
        <NightScene />
        <CharacterScene />
        <AboutScene />
        <MistReveal />
        <ExperienceScene />
        <EducationScene />
        <SkillsScene />
        <div data-l="ribbon" className="pointer-events-none invisible absolute inset-0">
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="thread-glow absolute inset-0 size-full"
            aria-hidden
          >
            <path
              data-ribbon-path
              d={RIBBON}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              fill="none"
              stroke="var(--thread)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              data-ribbon-path
              d={RIBBON}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              fill="none"
              stroke="oklch(0.8 0.14 15)"
              strokeWidth="2"
              strokeLinecap="round"
              transform="translate(0 -4)"
            />
          </svg>
          <div data-ribbon-text className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <button
              type="button"
              onClick={handleRibbonClick}
              aria-label="Reveal the meaning of the red ribbon"
              className="pointer-events-auto mb-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-thread/50 bg-glass/60 px-3.5 py-1 text-[10px] font-semibold tracking-[0.34em] text-foreground uppercase backdrop-blur-md transition-all hover:scale-105 hover:border-thread hover:bg-thread/25"
            >
              <span className="size-1.5 rounded-full bg-thread shadow-[0_0_8px_var(--thread)]" />
              {projects.eyebrow}
            </button>
            <h2 className="text-luminous max-w-2xl font-display text-4xl leading-tight font-light text-foreground md:text-6xl">
              {projects.heading}
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
}