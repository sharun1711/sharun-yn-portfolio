import { scenes, sceneVideos, story } from "@/data/portfolioData";
import { ParticleCanvas } from "../ParticleCanvas";
import { SceneBackdrop } from "../SceneBackdrop";

export function CharacterScene() {
  return (
    <div data-l="char" className="invisible absolute inset-0">
      <div data-stage="a" className="absolute inset-0">
        <SceneBackdrop src={scenes.characterStage1} tone="dusk" paint="figureClose" />
      </div>
      <div data-stage="b" className="absolute inset-0">
        <SceneBackdrop src={scenes.characterStage2} videoSrc={sceneVideos.mountainTwilight} tone="sunset" paint="figureMid" />
      </div>
      <div data-stage="c" className="absolute inset-0">
        <SceneBackdrop src={scenes.characterStage3} tone="ember" paint="figureWide" />
        <div data-petals className="absolute inset-0">
          <ParticleCanvas kind="petals" />
        </div>
      </div>
      <div className="scrim-soft pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
        <p
          data-char-text="a"
          className="text-luminous absolute max-w-3xl text-center font-display text-4xl font-light text-foreground italic md:text-6xl"
        >
          {story.stageA}
        </p>
        <p
          data-char-text="b"
          className="text-luminous absolute max-w-3xl text-center font-display text-3xl leading-tight font-light text-foreground md:text-5xl"
        >
          {story.stageB}
        </p>
      </div>
      <div data-char-white className="pointer-events-none absolute inset-0 bg-foreground" />
    </div>
  );
}

/** White mist reveal that sits above the character sequence and the city beneath it. */
export function MistReveal() {
  return (
    <div data-l="mist" className="pointer-events-none invisible absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-mist" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="relative w-full max-w-3xl py-16">
          <svg
            data-brush-wrap
            viewBox="0 0 800 260"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden
          >
            <defs>
              <filter id="brush-rough" x="-10%" y="-40%" width="120%" height="180%">
                <feTurbulence type="fractalNoise" baseFrequency="0.035 0.4" numOctaves="2" seed="7" />
                <feDisplacementMap in="SourceGraphic" scale="9" />
              </filter>
            </defs>
            <path
              data-brush
              d="M 70 190 C 20 120, 120 28, 400 24 C 690 20, 800 100, 752 176 C 700 250, 300 262, 90 222"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              fill="none"
              stroke="var(--thread)"
              strokeWidth="11"
              filter="url(#brush-rough)"
            />
          </svg>
          <p
            data-mist-text
            className="relative text-center font-display text-3xl font-medium text-ink md:text-5xl"
          >
            {story.mistReveal}
          </p>
        </div>
      </div>
    </div>
  );
}
