import { useState } from "react";
import { X } from "lucide-react";
import { about, scenes, sceneVideos, type Hotspot } from "@/data/portfolioData";
import { useAudio } from "../AudioEngine";
import { SceneBackdrop } from "../SceneBackdrop";

function Beacon({
  spot,
  active,
  onSelect,
  left,
  top,
  className,
}: {
  spot: Hotspot;
  active: boolean;
  onSelect: () => void;
  left: number;
  top: number;
  className: string;
}) {
  return (
    <button
      type="button"
      aria-label={spot.name}
      aria-pressed={active}
      onClick={onSelect}
      style={{ left: `${left}%`, top: `${top}%` }}
      className={`group absolute z-10 size-11 -translate-1/2 cursor-pointer rounded-full outline-hidden ${className}`}
    >
      <span className="animate-ripple absolute inset-3 rounded-full border border-beacon/80" />
      <span className="animate-ripple absolute inset-3 rounded-full border border-foreground/70 [animation-delay:1.3s]" />
      <span
        className={`beacon-core absolute inset-3.5 rounded-full transition-transform duration-300 group-hover:scale-125 group-focus-visible:scale-125 ${active ? "scale-125" : ""}`}
      />
      <span className="glass-panel pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        {spot.name}
      </span>
    </button>
  );
}

export function AboutScene() {
  const [activeId, setActiveId] = useState<string | null>(about.hotspots[0]?.id ?? null);
  const { playChime } = useAudio();
  const active = about.hotspots.find((spot) => spot.id === activeId) ?? null;

  const toggle = (id: string) => {
    playChime(784);
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <div data-l="about" className="invisible absolute inset-0">
      <SceneBackdrop src={scenes.tokyoGoldenHour} videoSrc={sceneVideos.citySunset} tone="sunset" paint="city">
        {about.hotspots.map((spot) => (
          <Beacon
            key={spot.id}
            spot={spot}
            active={spot.id === activeId}
            onSelect={() => toggle(spot.id)}
            left={spot.x}
            top={spot.y}
            className="hidden md:block"
          />
        ))}
      </SceneBackdrop>
      <div className="scrim-left pointer-events-none absolute inset-0" />
<div data-ui className="pointer-events-none absolute inset-0">
        {about.hotspots.map((spot) => (
          <Beacon
            key={spot.id}
            spot={spot}
            active={spot.id === activeId}
            onSelect={() => toggle(spot.id)}
            left={spot.mx}
            top={spot.my}
            className="md:hidden"
          />
        ))}
        <div className="pointer-events-none absolute top-[22%] right-5 left-5 max-w-md md:top-1/3 md:left-10">
          <h2 className="text-luminous font-display text-4xl leading-[1.08] font-light text-foreground md:text-5xl">
            {about.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="text-luminous mt-4 max-w-xs text-sm text-foreground/85">{about.caption}</p>
        </div>

        {active && (
          <article
  key={active.id}
  className="glass-panel pointer-events-auto animate-in ... "
>

            <button
              type="button"
              aria-label="Close story"
              onClick={() => setActiveId(null)}
              className="absolute top-3 right-3 flex size-9 cursor-pointer items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-foreground"
            >
              <X className="size-4" />
            </button>
            <p className="pr-8 text-[11px] font-semibold tracking-[0.28em] text-beacon uppercase">
              {active.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl font-normal text-foreground">{active.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">{active.body}</p>
            <div className="mt-5 flex items-baseline gap-3 border-t border-foreground/10 pt-4">
              <span className="font-display text-3xl text-foreground">{active.stat}</span>
              <span className="text-xs tracking-wide text-muted-foreground">{active.statLabel}</span>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
