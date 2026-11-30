import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Sparkles, X } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "@/data/portfolioData";
import { useAudio } from "./AudioEngine";
import { PaintedScene, SafeImg, SafeVideo } from "./SceneBackdrop";
import { useSmooth } from "./smooth";

function Artwork({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={`scene-fallback scene-${project.tone} absolute inset-0 ${className ?? ""}`}>
      <PaintedScene variant={project.paint} />
      <SafeImg
        src={project.image}
        width={800}
        height={1000}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
      {project.video && <SafeVideo src={project.video} poster={project.image} />}
    </div>
  );
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [shown, setShown] = useState<Project | null>(null);
  const { stop, start } = useSmooth();
  const { playChime } = useAudio();

  const filtered = useMemo(() => {
    if (category === "All") return projects.items;
    return projects.items.filter((item) => item.category === category);
  }, [category]);

  const currentIndex = useMemo(() => {
    if (!shown) return -1;
    return filtered.findIndex((p) => p.id === shown.id);
  }, [filtered, shown]);

  const open = (project: Project) => {
    playChime(880);
    setShown(project);
    setOpenId(project.id);
    stop();
  };

  const close = useCallback(() => {
    setOpenId(null);
    start();
  }, [start]);

  const navigateModal = useCallback(
    (delta: number) => {
      if (filtered.length <= 1 || currentIndex < 0) return;
      const next = filtered[(currentIndex + delta + filtered.length) % filtered.length];
      if (!next) return;
      playChime(delta > 0 ? 932 : 784);
      setShown(next);
      setOpenId(next.id);
    },
    [currentIndex, filtered, playChime],
  );

  // Keyboard Left/Right navigation inside full-screen project modal
  useEffect(() => {
    if (openId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") navigateModal(1);
      else if (e.key === "ArrowLeft") navigateModal(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId, navigateModal]);

  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set("[data-card]", { opacity: 0, y: 36 });
      ScrollTrigger.batch("[data-card]", {
        start: "top 90%",
        once: true,
        onEnter: (cards) =>
          gsap.to(cards, { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: "power3.out", overwrite: true }),
      });
    }, ref);
    return () => ctx.revert();
  }, [category]);

  return (
    <section ref={ref} id="projects" className="relative z-10 px-5 pt-4 pb-28 md:px-10 md:pb-40">
      {/* Category Filter Pills */}
      <div className="mx-auto mb-10 flex max-w-5xl flex-wrap items-center justify-center gap-2">
        {projects.categories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => {
                playChime(740);
                setCategory(cat);
              }}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide backdrop-blur-md transition-all duration-300 ${
                active
                  ? "border-meteor-glow/75 bg-glass/85 text-foreground shadow-[0_0_20px_rgba(197,232,255,0.3)]"
                  : "border-foreground/15 bg-glass/45 text-foreground/75 hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Floating Glass Memory Windows */}
      <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <li key={project.id} data-card>
            <button
              type="button"
              onClick={() => open(project)}
              className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-foreground/20 text-left shadow-2xl outline-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-meteor-glow/85 hover:shadow-[0_0_40px_-4px_rgba(197,232,255,0.55)] focus-visible:border-meteor-glow"
            >
              <Artwork
                project={project}
                className="transition-all duration-700 ease-out group-hover:scale-108 group-hover:brightness-110"
              />
              <span className="scrim-card pointer-events-none absolute inset-0" />
              <span className="pointer-events-none absolute inset-0 bg-radial from-meteor-glow/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute top-4 left-4 rounded-full border border-foreground/25 bg-obsidian/65 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-foreground uppercase backdrop-blur-sm">
                {project.tag}
              </span>
              <span className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-full border border-foreground/20 bg-obsidian/50 text-foreground/75 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <ArrowUpRight className="size-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-5">
                <span className="block font-display text-3xl leading-tight text-foreground">{project.title}</span>
                <span className="mt-1.5 block text-sm leading-snug text-foreground/85">{project.summary}</span>
                <span className="mt-3 flex flex-wrap gap-1">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-foreground/15 bg-obsidian/55 px-2 py-0.5 text-[10px] text-foreground/85 backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Full-Screen Cinematic Project Showcase Dialog */}
      <Dialog.Root open={openId !== null} onOpenChange={(next) => !next && close()}>
        <Dialog.Portal>
          <Dialog.Overlay className="data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 fixed inset-0 z-[60] bg-obsidian/75 backdrop-blur-md duration-300" />
          <Dialog.Content
            data-lenis-prevent
            aria-describedby={undefined}
            className="data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 no-scrollbar fixed top-1/2 left-1/2 z-[60] grid max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-5xl -translate-1/2 grid-cols-1 overflow-y-auto rounded-2xl border border-meteor-glow/25 bg-obsidian shadow-2xl outline-hidden duration-300 md:grid-cols-2 md:overflow-hidden"
          >
            {shown && (
              <>
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[560px]">
                  <Artwork project={shown} />
                  <div className="scrim-bottom pointer-events-none absolute inset-0" />
                  {filtered.length > 1 && (
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => navigateModal(-1)}
                        aria-label="Previous project"
                        className="nav-glass inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-foreground/15"
                      >
                        <ChevronLeft className="size-4" /> Prev
                      </button>
                      <span className="nav-glass rounded-full px-3 py-1 text-[11px] text-foreground/85 tabular-nums">
                        {currentIndex + 1} / {filtered.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigateModal(1)}
                        aria-label="Next project"
                        className="nav-glass inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-foreground/15"
                      >
                        Next <ChevronRight className="size-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="relative flex flex-col p-6 md:p-9">
                  <Dialog.Close
                    aria-label="Close project"
                    className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-foreground"
                  >
                    <X className="size-4" />
                  </Dialog.Close>
                  <p className="pr-10 text-[11px] font-semibold tracking-[0.28em] text-thread uppercase">
                    {shown.category}
                  </p>
                  <Dialog.Title className="mt-2 font-display text-4xl leading-tight font-normal text-foreground md:text-5xl">
                    {shown.title}
                  </Dialog.Title>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/85">{shown.overview}</p>

                  {shown.features.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {shown.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/80">
                          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-meteor-glow" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <dl className="mt-5 divide-y divide-foreground/10 border-y border-foreground/10 text-sm">
                    {(
                      [
                        ["Role", shown.role],
                        ["Year", shown.year],
                        ["Highlight", shown.metric],
                      ] as const
                    ).map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-between gap-4 py-2">
                        <dt className="text-xs tracking-wide text-muted-foreground uppercase">{label}</dt>
                        <dd className="text-right text-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {shown.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-foreground/15 bg-foreground/5 px-2.5 py-1 text-[11px] text-foreground/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3 md:mt-auto md:pt-6">
                    <a
                      href={shown.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-thread px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      Visit Project <ArrowUpRight className="size-4" />
                    </a>
                    <a
                      href={shown.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10"
                    >
                      <Github className="size-4" /> GitHub
                    </a>
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
