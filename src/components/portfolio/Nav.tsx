import { useEffect, useState } from "react";
import { navLinks, type SectionId } from "@/data/portfolioData";
import { useAudio } from "./AudioEngine";
import { useSmooth } from "./smooth";
import { FILM_TARGETS } from "./timeline";

/** Scroll position, in pixels, where a section lands. */
function targetFor(id: SectionId): number {
  const filmTime = FILM_TARGETS[id];
  if (filmTime !== undefined) return filmTime * window.innerHeight;
  const el = document.getElementById(id);
  if (!el) return 0;
  const top = el.getBoundingClientRect().top + window.scrollY;
  return id === "projects" ? top - window.innerHeight * 0.55 : top;
}

export function Nav() {
  const { scrollTo } = useSmooth();
  const { setMood, playChime } = useAudio();
  const [active, setActive] = useState<SectionId>("story");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const y = window.scrollY + vh * 0.35;
      let current: SectionId = "story";
      for (const link of navLinks) {
        if (targetFor(link.id) <= y) current = link.id;
      }
      setActive(current);

      // Sync continuous soundtrack mood with the active environment
      const screenPos = window.scrollY / vh;
      if (current === "story" && screenPos >= 0.85 && screenPos < 6.2) {
        setMood("celestial");
      } else {
        setMood(current);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [setMood]);

  // Optional keyboard navigation between environments (PageDown/PageUp or Alt+ArrowDown/ArrowUp)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector('[role="dialog"]')) return;

      const idx = navLinks.findIndex((l) => l.id === active);
      if (e.key === "PageDown" || (e.altKey && e.key === "ArrowDown")) {
        e.preventDefault();
        const next = navLinks[Math.min(navLinks.length - 1, idx + 1)];
        if (next) scrollTo(targetFor(next.id));
      } else if (e.key === "PageUp" || (e.altKey && e.key === "ArrowUp")) {
        e.preventDefault();
        const prev = navLinks[Math.max(0, idx - 1)];
        if (prev) scrollTo(targetFor(prev.id));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, scrollTo]);

  return (
    <nav
      aria-label="Sections"
      className="nav-glass no-scrollbar fixed top-4 left-1/2 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-0.5 overflow-x-auto rounded-full px-2 py-1.5 md:gap-1 md:px-5 md:py-2"
    >
      {navLinks.map((link) => (
        <button
          key={link.id}
          type="button"
          aria-current={active === link.id ? "true" : undefined}
          onClick={() => {
            playChime(820);
            scrollTo(targetFor(link.id));
          }}
          className={`shrink-0 cursor-pointer rounded-full px-2.5 py-1.5 text-[11px] font-medium tracking-wide transition-colors duration-300 md:px-3 md:text-[13px] ${
            active === link.id ? "bg-foreground/15 text-foreground" : "text-foreground/70 hover:text-foreground"
          }`}
        >
          {link.label}
        </button>
      ))}
    </nav>
  );
}
