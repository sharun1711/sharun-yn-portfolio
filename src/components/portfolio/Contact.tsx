import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Download, Github, Instagram, Linkedin, Mail, Send, Sparkles, X } from "lucide-react";
import { contact, profile, scenes, sceneVideos } from "@/data/portfolioData";
import { useAudio } from "./AudioEngine";
import { ParticleCanvas } from "./ParticleCanvas";
import { SceneBackdrop } from "./SceneBackdrop";

const LINKS = [
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false, download: false },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, external: true, download: false },
  { label: "GitHub", href: profile.github, icon: Github, external: true, download: false },
  { label: "Instagram", href: profile.instagram, icon: Instagram, external: true, download: false },
  { label: "Download CV", href: profile.resume, icon: Download, external: true, download: true },
];

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const burstCanvasRef = useRef<HTMLCanvasElement>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { playConnect } = useAudio();

  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const finaleVideo = ref.current?.querySelector<HTMLVideoElement>("[data-scrub-video]");
      if (finaleVideo) {
        const proxy = { p: 0 };
        let pendingTarget: number | null = null;

        const applyFrame = () => {
          if (!finaleVideo.duration || Number.isNaN(finaleVideo.duration)) return;
          const target = Math.min(finaleVideo.duration - 0.04, Math.max(0, proxy.p * finaleVideo.duration));
          if (finaleVideo.seeking) {
            pendingTarget = target;
            return;
          }
          if (Math.abs(finaleVideo.currentTime - target) > 0.015) {
            finaleVideo.currentTime = target;
          }
        };

        const onSeeked = () => {
          if (pendingTarget !== null && Math.abs(finaleVideo.currentTime - pendingTarget) > 0.015) {
            const next = pendingTarget;
            pendingTarget = null;
            finaleVideo.currentTime = next;
          } else {
            pendingTarget = null;
          }
        };

        finaleVideo.addEventListener("loadedmetadata", applyFrame);
        finaleVideo.addEventListener("seeked", onSeeked);
        cleanups.push(() => {
          finaleVideo.removeEventListener("loadedmetadata", applyFrame);
          finaleVideo.removeEventListener("seeked", onSeeked);
        });

        gsap.to(proxy, {
          p: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
          onUpdate: applyFrame,
        });
      }

      gsap.fromTo(
        "[data-zoom]",
        { scale: 1.16 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top top", scrub: 1 },
        },
      );
      gsap.fromTo(
        "[data-finale]",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.15,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 45%" },
        },
      );
      gsap.to("[data-finale-thread]", {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 80%", end: "top top", scrub: 1 },
      });
    }, ref);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  /** Luminous floating particle burst triggered by clicking "Let's Connect" */
  const fireConnectBurst = () => {
    const canvas = burstCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = Math.max(1, w * dpr);
    canvas.height = Math.max(1, h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = ["#C5E8FF", "#F49BC0", "#FFB36A", "#e11d48", "#F4F8FF"];
    const sparks: Spark[] = Array.from({ length: 56 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 5.2;
      return {
        x: w / 2,
        y: h * 0.56,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        size: 1.8 + Math.random() * 3.4,
        alpha: 1,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    let frames = 0;
    const step = () => {
      frames += 1;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        s.vx *= 0.985;
        s.alpha -= 0.015;
        if (s.alpha > 0.02) {
          alive = true;
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (alive && frames < 95) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, w, h);
    };
    requestAnimationFrame(step);
  };

  const handleConnectClick = () => {
    playConnect();
    fireConnectBurst();
    setFormOpen(true);
    setSent(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    playConnect();
    fireConnectBurst();
    setSent(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section ref={ref} id="contact" className="relative z-10 min-h-dvh w-full overflow-hidden bg-background py-20">
      <SceneBackdrop src={scenes.twilightFinale} videoSrc={sceneVideos.twilightEnding} tone="twilight" paint="crater" />
      <ParticleCanvas kind="shooting" />
      <canvas ref={burstCanvasRef} aria-hidden className="pointer-events-none absolute inset-0 z-20 size-full" />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="thread-glow pointer-events-none absolute inset-0 size-full"
        aria-hidden
      >
        <path
          data-finale-thread
          d="M -60 760 C 240 690, 420 860, 700 790 C 960 725, 1120 840, 1500 730"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1}
          fill="none"
          stroke="var(--thread)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
      <div className="scrim-soft pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-10rem)] max-w-4xl flex-col items-center justify-center px-6 text-center">
        <p
          data-finale
          className="text-luminous text-[11px] font-semibold tracking-[0.36em] text-meteor-glow uppercase"
        >
          Final Destination
        </p>
        <h2
          data-finale
          className="text-luminous mt-3 max-w-4xl font-display text-4xl leading-tight font-light text-foreground md:text-6xl"
        >
          {contact.heading}
        </h2>
        <p data-finale className="text-luminous mt-4 max-w-xl text-sm leading-relaxed text-foreground/85 md:text-base">
          {contact.subline}
        </p>

        {/* Glowing "Let's Connect" trigger with floating particle burst */}
        <div data-finale className="mt-7">
          <button
            type="button"
            onClick={handleConnectClick}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-meteor-glow/60 bg-thread/85 px-7 py-3 text-sm font-medium tracking-wider text-primary-foreground shadow-[0_0_32px_rgba(225,29,72,0.5)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-thread hover:shadow-[0_0_44px_rgba(197,232,255,0.65)]"
          >
            <Sparkles className="size-4 transition-transform duration-300 group-hover:rotate-12" />
            <span>Let&apos;s Connect</span>
          </button>
        </div>

        {/* Interactive Glass Contact Form */}
        {formOpen && (
          <div className="glass-panel animate-in fade-in zoom-in-95 slide-in-from-bottom-3 relative mt-7 w-full max-w-lg rounded-2xl border-meteor-glow/30 p-6 text-left duration-300">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close contact form"
              className="absolute top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-full text-foreground/70 hover:bg-foreground/10 hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            {sent ? (
              <div className="flex flex-col items-center py-6 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-meteor-glow/20 text-meteor-glow">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-3 font-display text-2xl text-foreground">Message Ready to Fly</h3>
                <p className="mt-1.5 text-sm text-foreground/80">
                  Your mail client has been opened to send your note to {profile.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="mt-4 cursor-pointer rounded-full border border-foreground/20 px-4 py-1.5 text-xs text-foreground hover:bg-foreground/10"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <p className="text-xs font-semibold tracking-[0.26em] text-meteor-glow uppercase">
                  Send a Message
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-foreground/15 bg-background/55 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-meteor-glow focus:outline-hidden"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-foreground/15 bg-background/55 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-meteor-glow focus:outline-hidden"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell me about your project, role, or idea..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border border-foreground/15 bg-background/55 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-meteor-glow focus:outline-hidden"
                />
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-thread px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Send className="size-4" />
                  Send Across the Twilight
                </button>
              </form>
            )}
          </div>
        )}

        {/* Direct Links & CV */}
        <div data-finale className="mt-7 flex max-w-xl flex-wrap justify-center gap-2.5">
          {LINKS.map(({ label, href, icon: Icon, external, download }) => (
            <a
              key={label}
              href={href}
              {...(download ? { download: "Sharun_S_CV.pdf" } : {})}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="nav-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-meteor-glow/60 hover:bg-foreground/15 md:px-5 md:py-2.5 md:text-sm"
            >
              <Icon className="size-4" />
              {label}
            </a>
          ))}
        </div>

        <p
          data-finale
          className="text-luminous mt-9 font-display text-lg text-foreground/90 italic md:text-2xl"
        >
          {contact.signoff}
        </p>
      </div>
    </section>
  );
}