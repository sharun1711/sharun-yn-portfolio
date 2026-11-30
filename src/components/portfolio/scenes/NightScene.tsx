import { MapPin, Sparkles } from "lucide-react";
import { easterEggs, profile, scenes, sceneVideos, story } from "@/data/portfolioData";
import { useAudio } from "../AudioEngine";
import { useEasterEggs } from "../CustomCursor";
import { ParticleCanvas } from "../ParticleCanvas";
import { SceneBackdrop } from "../SceneBackdrop";

const INFINITY =
  "M 720 450 C 800 370, 980 350, 1020 450 C 980 550, 800 530, 720 450 C 640 370, 460 350, 420 450 C 460 550, 640 530, 720 450";

export function NightScene() {
  const { playMeteor } = useAudio();
  const { triggerMeteorBurst, triggerToast } = useEasterEggs();

  const handleCometClick = () => {
    playMeteor();
    triggerMeteorBurst();
    triggerToast(easterEggs.cometMessage, "comet");
  };

  return (
    <>
      <div data-l="night" className="invisible absolute inset-0">
        <SceneBackdrop src={scenes.nightCometSky} videoSrc={sceneVideos.meteorShower} tone="night" paint="night">
          <button
            type="button"
            onClick={handleCometClick}
            aria-label="Trigger a twilight meteor shower"
            title="Wish on the comet"
            style={{ left: "72%", top: "28%" }}
            className="group absolute z-20 flex size-16 -translate-1/2 cursor-pointer items-center justify-center rounded-full outline-hidden"
          >
            <span className="animate-ripple absolute inset-3 rounded-full border border-meteor-glow/80" />
            <span className="star-core size-3.5 rounded-full transition-transform duration-300 group-hover:scale-150" />
          </button>
        </SceneBackdrop>
        <ParticleCanvas kind="stars" />
        <ParticleCanvas kind="shooting" />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid meet"
          className="silver-glow pointer-events-none absolute inset-0 size-full"
          aria-hidden
        >
          <path
            data-night-thread
            d={INFINITY}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1}
            fill="none"
            stroke="var(--silver)"
            strokeWidth="1.6"
            opacity="0.85"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6">
          <h2
            data-night-text
            className="text-luminous text-center font-display text-3xl leading-tight font-light text-foreground md:text-5xl"
          >
            {story.nightStatement.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          {/* Floating cinematic profile HUD integrated into the celestial sky */}
          <div
            data-night-text
            className="glass-panel pointer-events-auto mt-8 w-full max-w-2xl rounded-2xl border-meteor-glow/25 p-5 text-left md:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] text-meteor-glow uppercase">
                  Celestial Profile
                </p>
                <h3 className="mt-1 font-display text-2xl font-normal text-foreground md:text-3xl">
                  {profile.name} <span className="text-lg text-foreground/70">· {profile.role}</span>
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-foreground/5 px-3 py-1 text-xs text-foreground/85">
                <MapPin className="size-3.5 text-sunset-pink" />
                {profile.location}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">{profile.bio}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Sparkles className="size-3.5 text-beacon" />
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-meteor-glow/25 bg-meteor-glow/10 px-2.5 py-0.5 text-[11px] text-foreground/90"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div data-l="flash" className="pointer-events-none invisible absolute inset-0 overflow-hidden">
        <div data-bloom className="flash-bloom absolute top-1/2 left-1/2 size-[160vmax] -translate-1/2" />
        <div data-solid className="absolute inset-0 bg-foreground" />
      </div>
    </>
  );
}
