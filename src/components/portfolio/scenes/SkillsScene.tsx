import { useState, type MouseEvent } from "react";
import { scenes, sceneVideos, skills } from "@/data/portfolioData";
import { useAudio } from "../AudioEngine";
import { ParticleCanvas } from "../ParticleCanvas";
import { SceneBackdrop } from "../SceneBackdrop";

export function SkillsScene() {
  const [activeId, setActiveId] = useState<string>(skills.defaultStar);
  const [hovered, setHovered] = useState<string | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { playChime } = useAudio();

  const active = skills.stars.find((star) => star.id === activeId) ?? null;
  const activeGroup = skills.constellations.find((group) => group.id === active?.constellation);
  const litGroup = hovered ?? active?.constellation ?? null;
  const starById = new Map(skills.stars.map((star) => [star.id, star]));

  const connectedStars = active
    ? skills.stars.filter((s) => s.constellation === active.constellation)
    : [];

  const selectStar = (id: string, index: number) => {
    playChime(587.33 + (index % 6) * 85);
    setActiveId(id);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * -16, y: ny * -12 });
  };

  return (
    <div
      data-l="skills"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="wipe-mask invisible absolute inset-0"
    >
      <SceneBackdrop
        src={scenes.milkywayConstellation}
        videoSrc={sceneVideos.nightConstellation}
        tone="night"
        paint="milkyway"
      />
      <ParticleCanvas kind="stars" />
      <div className="scrim-left pointer-events-none absolute inset-0" />
      <div data-ui className="absolute inset-0">
        <div className="pointer-events-none absolute top-20 right-5 left-5 max-w-sm md:top-[20%] md:left-10">
          <h2 className="text-luminous font-display text-4xl leading-[1.08] font-light text-foreground md:text-5xl">
            {skills.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="text-luminous mt-4 max-w-xs text-sm text-foreground/85">{skills.caption}</p>
        </div>

        {/* Constellation selector pills for quick exploration */}
        <div className="absolute top-[33%] left-5 z-20 hidden flex-wrap gap-1.5 md:top-[52%] md:left-10 md:flex md:max-w-xs">
          {skills.constellations.map((group) => {
            const isLit = litGroup === group.id;
            const firstStar = skills.stars.find((s) => s.constellation === group.id);
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => firstStar && selectStar(firstStar.id, 1)}
                onMouseEnter={() => setHovered(group.id)}
                onMouseLeave={() => setHovered(null)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide transition-all duration-300 ${
                  isLit
                    ? "border-meteor-glow/75 bg-meteor-glow/20 text-foreground shadow-[0_0_16px_rgba(197,232,255,0.3)]"
                    : "border-foreground/15 bg-glass/50 text-foreground/70 hover:text-foreground"
                }`}
              >
                {group.name}
              </button>
            );
          })}
        </div>

        <div
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          }}
          className="absolute inset-x-4 top-[38%] bottom-[34%] transition-transform duration-300 ease-out md:top-[12%] md:right-[5%] md:bottom-[36%] md:left-[40%]"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden
          >
            {skills.constellations.flatMap((group) =>
              group.lines.map(([from, to]) => {
                const a = starById.get(from);
                const b = starById.get(to);
                if (!a || !b) return null;
                const lit = litGroup === group.id;
                return (
                  <line
                    key={`${from}-${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={lit ? "var(--meteor-glow)" : "rgba(255,255,255,0.22)"}
                    strokeWidth={lit ? 1.8 : 0.9}
                    strokeDasharray={lit ? "none" : "2 2"}
                    vectorEffect="non-scaling-stroke"
                    className="transition-all duration-500"
                  />
                );
              }),
            )}
          </svg>
          {skills.stars.map((star, index) => {
            const isActive = star.id === activeId;
            const isSameConstellation = litGroup === star.constellation;
            return (
              <button
                key={star.id}
                type="button"
                aria-label={star.name}
                aria-pressed={isActive}
                onClick={() => selectStar(star.id, index)}
                onMouseEnter={() => setHovered(star.constellation)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(star.constellation)}
                onBlur={() => setHovered(null)}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                className="group absolute size-11 -translate-1/2 cursor-pointer rounded-full outline-hidden"
              >
                {isActive && (
                  <span className="animate-ripple absolute inset-2 rounded-full border border-meteor-glow/85" />
                )}
                <span
                  style={{ animationDelay: `${(index * 0.47) % 3}s` }}
                  className="animate-twinkle absolute inset-0 flex items-center justify-center"
                >
                  <span
                    className={`star-core block rounded-full transition-all duration-300 group-hover:size-5 group-focus-visible:size-5 ${
                      isActive ? "size-5 shadow-[0_0_24px_6px_rgba(197,232,255,0.85)]" : isSameConstellation ? "size-4" : "size-2.5 opacity-80"
                    }`}
                  />
                </span>
                <span
                  className={`text-luminous pointer-events-none absolute top-full left-1/2 -translate-x-1/2 text-[11px] font-medium whitespace-nowrap text-foreground transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                    isActive || isSameConstellation ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {star.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Constellation Detail Panel (No percentage bars per spec) */}
        {active && (
          <article
            key={active.id}
            aria-live="polite"
            className="glass-panel animate-in fade-in slide-in-from-bottom-3 absolute inset-x-4 bottom-4 rounded-2xl border-meteor-glow/30 p-5 duration-500 md:inset-x-auto md:right-10 md:bottom-10 md:w-[370px]"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 font-display text-2xl leading-tight text-foreground">{active.name}</h3>
              <span className="shrink-0 rounded-full border border-aura/40 bg-aura/10 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-aura uppercase">
                {activeGroup?.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">{active.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {active.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-meteor-glow/25 bg-meteor-glow/10 px-2.5 py-1 text-[11px] text-foreground/90"
                >
                  {tool}
                </span>
              ))}
            </div>
            {connectedStars.length > 1 && (
              <div className="mt-4 border-t border-foreground/10 pt-3">
                <p className="text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                  Connected Stars
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {connectedStars.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectStar(s.id, idx)}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] transition-colors ${
                        s.id === active.id
                          ? "bg-meteor-glow/25 text-foreground"
                          : "bg-foreground/5 text-foreground/70 hover:bg-foreground/15 hover:text-foreground"
                      }`}
                    >
                      ✦ {s.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        )}
      </div>
    </div>
  );
}
