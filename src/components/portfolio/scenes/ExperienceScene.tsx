import { useState } from "react";
import { experience, scenes, sceneVideos } from "@/data/portfolioData";
import { useAudio } from "../AudioEngine";
import { SafeImg, SceneBackdrop } from "../SceneBackdrop";

const LAMPS: { x: number; y: number; delay: string }[] = [
  { x: 14.2, y: 30.6, delay: "0s" },
  { x: 19.9, y: 30.6, delay: "0.65s" },
  { x: 86.2, y: 30.3, delay: "0.65s" },
  { x: 91.4, y: 30.3, delay: "0s" },
];

function PaintedTrain() {
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden>
      
      
      
       
    </svg>
  );
}

export function ExperienceScene() {
  const stations = experience.stations;
  const [activeId, setActiveId] = useState(stations[stations.length - 1]?.id ?? "");
  const { playChime } = useAudio();
  const active = stations.find((station) => station.id === activeId) ?? stations[0];

  const selectStation = (id: string) => {
    playChime(659.25);
    setActiveId(id);
  };

  return (
    <div data-l="exp" className="invisible absolute inset-0">
      <SceneBackdrop src={scenes.railwayCrossing} videoSrc={sceneVideos.railwayCrossing} tone="day" paint="rail">
        {LAMPS.map((lamp) => (
          <span
            key={lamp.x}
            style={{ left: `${lamp.x}%`, top: `${lamp.y}%`, animationDelay: lamp.delay }}
            className="crossing-lamp animate-crossing absolute aspect-square w-[4.4%] -translate-1/2 rounded-full"
          />
        ))}
        <div className="absolute top-[52%] left-1/2 aspect-square w-[30%] -translate-x-1/2 -translate-y-[32%]">
          <div data-train className="relative size-full origin-[50%_32%] will-change-transform">
            <PaintedTrain />
            <SafeImg
              src={scenes.commuterTrain}
              width={1024}
              height={1024}
              fetchPriority="low"
              className="absolute inset-0 size-full bg-transparent object-contain"
            />
          </div>
        </div>
      </SceneBackdrop>
      <div className="scrim-left pointer-events-none absolute inset-0" />
      <div className="scrim-bottom pointer-events-none absolute inset-0" />

      <div data-ui className="absolute inset-0 flex flex-col px-5 pt-20 pb-6 md:px-10 md:pt-24 md:pb-12">
        <div className="flex min-h-0 flex-1 flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md shrink-0">
            <h2 className="text-luminous font-display text-4xl leading-[1.08] font-light text-foreground md:text-5xl">
              {experience.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="text-luminous mt-3 max-w-xs text-sm text-foreground/85">{experience.caption}</p>
          </div>

          {active && (
            <article
              key={active.id}
              aria-live="polite"
              data-lenis-prevent
              className="glass-panel no-scrollbar animate-in fade-in slide-in-from-right-4 min-h-0 w-full overflow-y-auto rounded-2xl p-5 duration-500 md:w-[400px] md:shrink-0 md:p-6"
            >
              <p className="text-[11px] font-semibold tracking-[0.28em] text-thread uppercase">{active.range}</p>
              <h3 className="mt-2 font-display text-2xl leading-tight text-foreground md:text-3xl">{active.role}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{active.company}</p>
              <ul className="mt-4 space-y-2.5">
                {active.bullets.map((bullet) => (
                  <li key={bullet} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-snug text-foreground/85">
                    <span className="mt-1.5 size-1.5 rounded-full bg-thread" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {active.stack.map((item) => (
                  <span key={item} className="rounded-full border border-foreground/15 bg-foreground/5 px-2.5 py-1 text-[11px] text-foreground/85">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          )}
        </div>

        <div className="relative mt-5 shrink-0">
          <div className="absolute top-[13px] right-0 left-0 h-px bg-foreground/80 shadow-[0_0_12px_var(--foreground)]" />
          <ol className="relative grid grid-cols-4">
            {stations.map((station) => {
              const isActive = station.id === active?.id;
              return (
                <li key={station.id} className="flex justify-center">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`${station.year} ${station.label}`}
                    onClick={() => selectStation(station.id)}
                    className="group flex min-w-0 cursor-pointer flex-col items-center gap-2 outline-hidden"
                  >
                    <span className="relative flex size-7 items-center justify-center">
                      {isActive && <span className="animate-ripple absolute inset-1.5 rounded-full border border-thread" />}
                      <span
                        className={`size-3.5 rounded-full border-2 border-foreground transition-all duration-300 group-hover:scale-125 group-focus-visible:scale-125 ${
                          isActive ? "scale-125 bg-thread shadow-[0_0_16px_3px_var(--thread)]" : "bg-background/70"
                        }`}
                      />
                    </span>
                    <span className="text-luminous font-display text-lg leading-none text-foreground md:text-xl">{station.year}</span>
                    <span className="text-luminous max-w-full truncate text-[10px] tracking-wide text-foreground/80 md:text-xs">
                      {station.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
