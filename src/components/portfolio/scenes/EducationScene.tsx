import { useState } from "react";
import { education, scenes } from "@/data/portfolioData";
import { useAudio } from "../AudioEngine";
import { ParticleCanvas } from "../ParticleCanvas";
import { SceneBackdrop } from "../SceneBackdrop";

export function EducationScene() {
  const [selectedId, setSelectedId] = useState<string>(education.cards[0]?.id ?? "");
  const { playChime } = useAudio();

  return (
    <div data-l="edu" className="invisible absolute inset-0">
      <SceneBackdrop src={scenes.sakuraMountains} tone="sakura" paint="sakura" />
      <div className="scrim-bottom pointer-events-none absolute inset-0" />
      <ParticleCanvas kind="sakura" />
      <div data-ui className="absolute inset-0 flex flex-col justify-between px-5 pt-24 pb-6 md:px-10 md:pt-[15vh] md:pb-12">
        <div className="max-w-md">
          <h2 className="text-luminous font-display text-4xl leading-[1.08] font-light text-foreground md:text-5xl">
            {education.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="text-luminous mt-3 text-sm text-foreground/85">
            Academic foundations and verified cloud, Java, and AI credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
          {education.cards.map((card) => {
            const isSelected = card.id === selectedId;
            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  playChime(740);
                  setSelectedId(card.id);
                }}
                className={`glass-panel cursor-pointer rounded-2xl p-4 text-left transition-all duration-300 hover:-translate-y-1.5 md:p-6 ${
                  isSelected
                    ? "border-beacon/55 shadow-[0_0_28px_rgba(255,179,106,0.25)]"
                    : "border-t-foreground/35 opacity-90 hover:opacity-100"
                }`}
              >
                <p className="text-[11px] font-semibold tracking-[0.28em] text-beacon uppercase">{card.kicker}</p>
                <h3 className="mt-2 font-display text-xl leading-tight text-foreground md:text-2xl">{card.title}</h3>
                <p className="mt-1.5 text-sm text-foreground/85">
                  {card.org} <span className="text-muted-foreground">· {card.period}</span>
                </p>
                <p className="mt-3 text-xs leading-relaxed text-foreground/80 md:text-sm">{card.detail}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {card.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-beacon/25 bg-beacon/10 px-2.5 py-0.5 text-[10px] font-medium text-foreground/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
