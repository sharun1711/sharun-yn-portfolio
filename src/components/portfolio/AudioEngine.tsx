import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import type { SectionId } from "@/data/portfolioData";

export type AudioMood = SectionId | "celestial";

interface MoodConfig {
  label: string;
  /** Frequencies in Hz for harmonic chord pads + piano arpeggio */
  chords: number[][];
  tempoMs: number;
  wave: OscillatorType;
  brightness: number;
}

/**
 * Original procedural harmonic palettes mapped to each environment in the spec.
 * Audio never starts automatically; it only initializes upon explicit visitor interaction.
 */
const MOODS: Record<AudioMood, MoodConfig> = {
  story: {
    label: "Sky Overture",
    chords: [
      [261.63, 329.63, 392.0, 493.88, 587.33],
      [220.0, 261.63, 329.63, 392.0, 523.25],
      [174.61, 220.0, 261.63, 329.63, 440.0],
      [196.0, 246.94, 293.66, 392.0, 493.88],
    ],
    tempoMs: 2800,
    wave: "triangle",
    brightness: 1500,
  },
  celestial: {
    label: "Celestial Piano",
    chords: [
      [293.66, 369.99, 440.0, 554.37, 659.25],
      [246.94, 293.66, 369.99, 440.0, 587.33],
      [196.0, 246.94, 293.66, 369.99, 493.88],
      [220.0, 277.18, 329.63, 440.0, 554.37],
    ],
    tempoMs: 3200,
    wave: "sine",
    brightness: 1300,
  },
  about: {
    label: "Golden City",
    chords: [
      [220.0, 261.63, 329.63, 392.0, 493.88],
      [174.61, 220.0, 261.63, 349.23, 440.0],
      [261.63, 329.63, 392.0, 493.88, 523.25],
      [196.0, 246.94, 293.66, 349.23, 440.0],
    ],
    tempoMs: 2600,
    wave: "triangle",
    brightness: 1200,
  },
  experience: {
    label: "Railway Rhythm",
    chords: [
      [246.94, 311.13, 369.99, 493.88, 554.37],
      [185.0, 246.94, 311.13, 369.99, 493.88],
      [207.65, 246.94, 311.13, 369.99, 466.16],
      [164.81, 207.65, 246.94, 329.63, 415.3],
    ],
    tempoMs: 2200,
    wave: "triangle",
    brightness: 1400,
  },
  education: {
    label: "Sakura Corridor",
    chords: [
      [261.63, 329.63, 392.0, 523.25, 659.25],
      [293.66, 349.23, 440.0, 523.25, 698.46],
      [220.0, 261.63, 329.63, 440.0, 587.33],
      [174.61, 220.0, 261.63, 392.0, 523.25],
    ],
    tempoMs: 3000,
    wave: "sine",
    brightness: 1700,
  },
  skills: {
    label: "Cosmic Synth",
    chords: [
      [146.83, 220.0, 293.66, 369.99, 554.37],
      [130.81, 196.0, 261.63, 329.63, 493.88],
      [164.81, 246.94, 329.63, 392.0, 587.33],
      [110.0, 164.81, 220.0, 293.66, 440.0],
    ],
    tempoMs: 3600,
    wave: "sine",
    brightness: 1050,
  },
  projects: {
    label: "Memory Pulse",
    chords: [
      [261.63, 329.63, 392.0, 493.88, 659.25],
      [293.66, 369.99, 440.0, 587.33, 739.99],
      [220.0, 261.63, 329.63, 493.88, 659.25],
      [196.0, 246.94, 293.66, 440.0, 587.33],
    ],
    tempoMs: 2000,
    wave: "triangle",
    brightness: 1900,
  },
  contact: {
    label: "Twilight Finale",
    chords: [
      [174.61, 220.0, 261.63, 329.63, 440.0],
      [196.0, 246.94, 293.66, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0, 523.25],
      [261.63, 329.63, 392.0, 493.88, 523.25],
    ],
    tempoMs: 3500,
    wave: "sine",
    brightness: 1150,
  },
};

interface AudioContextValue {
  enabled: boolean;
  volume: number;
  mood: AudioMood;
  toggle: () => void;
  enable: () => void;
  setVolume: (v: number) => void;
  setMood: (m: AudioMood) => void;
  playChime: (pitch?: number) => void;
  playMeteor: () => void;
  playWhoosh: () => void;
  playRibbon: () => void;
  playConnect: () => void;
}

const AudioCtx = createContext<AudioContextValue>({
  enabled: false,
  volume: 0.35,
  mood: "story",
  toggle: () => {},
  enable: () => {},
  setVolume: () => {},
  setMood: () => {},
  playChime: () => {},
  playMeteor: () => {},
  playWhoosh: () => {},
  playRibbon: () => {},
  playConnect: () => {},
});

export const useAudio = () => useContext(AudioCtx);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolumeState] = useState(0.35);
  const [mood, setMoodState] = useState<AudioMood>("story");

  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const moodRef = useRef<AudioMood>("story");
  const enabledRef = useRef(false);
  const volumeRef = useRef(0.35);

  const ensureContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      const ac = new AC();
      const filter = ac.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1400;

      const master = ac.createGain();
      master.gain.value = 0.0001;

      filter.connect(master);
      master.connect(ac.destination);

      ctxRef.current = ac;
      filterRef.current = filter;
      masterRef.current = master;
    }
    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const scheduleChord = useCallback(() => {
    if (!enabledRef.current) return;
    const ac = ctxRef.current;
    const filter = filterRef.current;
    if (!ac || !filter) return;

    const cfg = MOODS[moodRef.current];
    const chord = cfg.chords[stepRef.current % cfg.chords.length];
    stepRef.current += 1;

    const now = ac.currentTime;
    const dur = cfg.tempoMs / 1000;
    filter.frequency.setTargetAtTime(cfg.brightness, now, 0.6);

    // Warm atmospheric pad (lowest 3 chord tones)
    chord.slice(0, 3).forEach((freq) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * 0.5, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.055, now + dur * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.15);
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      osc.stop(now + dur * 1.2);
    });

    // Delicate anime piano arpeggio across chord tones
    chord.forEach((freq, idx) => {
      const start = now + idx * (dur / (chord.length + 0.8));
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.048, start + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 1.45);
      osc.connect(g);
      g.connect(filter);
      osc.start(start);
      osc.stop(start + 1.5);
    });

    timerRef.current = window.setTimeout(scheduleChord, cfg.tempoMs);
  }, []);

  const stopLoop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const enable = useCallback(() => {
    const ac = ensureContext();
    if (!ac || !masterRef.current) return;
    if (enabledRef.current) return;
    enabledRef.current = true;
    setEnabled(true);
    masterRef.current.gain.setTargetAtTime(volumeRef.current * 0.55, ac.currentTime, 0.35);
    stopLoop();
    scheduleChord();
  }, [ensureContext, scheduleChord, stopLoop]);

  const disable = useCallback(() => {
    enabledRef.current = false;
    setEnabled(false);
    stopLoop();
    if (ctxRef.current && masterRef.current) {
      masterRef.current.gain.setTargetAtTime(0.0001, ctxRef.current.currentTime, 0.25);
    }
  }, [stopLoop]);

  const toggle = useCallback(() => {
    if (enabledRef.current) disable();
    else enable();
  }, [disable, enable]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    volumeRef.current = clamped;
    setVolumeState(clamped);
    if (enabledRef.current && ctxRef.current && masterRef.current) {
      masterRef.current.gain.setTargetAtTime(clamped * 0.55, ctxRef.current.currentTime, 0.1);
    }
  }, []);

  const setMood = useCallback((next: AudioMood) => {
    if (moodRef.current === next) return;
    moodRef.current = next;
    setMoodState(next);
  }, []);

  // Soft magical chime for interactive clicks
  const playChime = useCallback((pitch = 880) => {
    if (!enabledRef.current || !ctxRef.current || !masterRef.current) return;
    const ac = ctxRef.current;
    const now = ac.currentTime;
    [pitch, pitch * 1.5].forEach((f, i) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.055);
      g.gain.setValueAtTime(0.0001, now + i * 0.055);
      g.gain.linearRampToValueAtTime(0.09 / (i + 1), now + i * 0.055 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.75);
      osc.connect(g);
      g.connect(masterRef.current!);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.8);
    });
  }, []);

  // Comet / meteor sparkle sweep
  const playMeteor = useCallback(() => {
    if (!enabledRef.current || !ctxRef.current || !masterRef.current) return;
    const ac = ctxRef.current;
    const now = ac.currentTime;
    [1318.5, 1174.66, 987.77, 783.99, 659.25].forEach((f, i) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now + i * 0.065);
      osc.frequency.exponentialRampToValueAtTime(f * 0.85, now + i * 0.065 + 0.5);
      g.gain.setValueAtTime(0.0001, now + i * 0.065);
      g.gain.linearRampToValueAtTime(0.08, now + i * 0.065 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.7);
      osc.connect(g);
      g.connect(masterRef.current!);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.75);
    });
  }, []);

  // Wind / cloud parting transition whoosh
  const playWhoosh = useCallback(() => {
    if (!enabledRef.current || !ctxRef.current || !masterRef.current) return;
    const ac = ctxRef.current;
    const now = ac.currentTime;
    const bufferSize = ac.sampleRate * 0.9;
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }
    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(280, now);
    bp.frequency.exponentialRampToValueAtTime(1600, now + 0.45);
    bp.frequency.exponentialRampToValueAtTime(420, now + 0.9);
    bp.Q.value = 1.6;

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    noise.connect(bp);
    bp.connect(g);
    g.connect(masterRef.current);
    noise.start(now);
    noise.stop(now + 0.92);
  }, []);

  // Red ribbon harmonic swell
  const playRibbon = useCallback(() => {
    if (!enabledRef.current || !ctxRef.current || !masterRef.current) return;
    const ac = ctxRef.current;
    const now = ac.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.08);
      g.gain.setValueAtTime(0.0001, now + i * 0.08);
      g.gain.linearRampToValueAtTime(0.075, now + i * 0.08 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.1);
      osc.connect(g);
      g.connect(masterRef.current!);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.15);
    });
  }, []);

  // Celebratory chime for "Let's Connect"
  const playConnect = useCallback(() => {
    if (!enabledRef.current || !ctxRef.current || !masterRef.current) return;
    const ac = ctxRef.current;
    const now = ac.currentTime;
    [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((f, i) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now + i * 0.06);
      g.gain.setValueAtTime(0.0001, now + i * 0.06);
      g.gain.linearRampToValueAtTime(0.085, now + i * 0.06 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 1.0);
      osc.connect(g);
      g.connect(masterRef.current!);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 1.05);
    });
  }, []);

  useEffect(() => {
    return () => {
      stopLoop();
      void ctxRef.current?.close();
    };
  }, [stopLoop]);

  const value = useMemo<AudioContextValue>(
    () => ({
      enabled,
      volume,
      mood,
      toggle,
      enable,
      setVolume,
      setMood,
      playChime,
      playMeteor,
      playWhoosh,
      playRibbon,
      playConnect,
    }),
    [enabled, volume, mood, toggle, enable, setVolume, setMood, playChime, playMeteor, playWhoosh, playRibbon, playConnect],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

/** Floating glassmorphic global music toggle, mood indicator, and volume slider. */
export function AudioControls() {
  const { enabled, volume, mood, toggle, setVolume } = useAudio();
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="nav-glass fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-full px-3 py-2 shadow-xl transition-all duration-300 md:right-6 md:bottom-6"
    >
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={enabled ? "Mute ambient music" : "Play ambient music"}
        className="flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground outline-hidden"
      >
        <span
          className={`flex size-7 items-center justify-center rounded-full transition-colors ${
            enabled ? "bg-thread text-primary-foreground shadow-[0_0_14px_var(--thread)]" : "bg-foreground/10 text-foreground/80"
          }`}
        >
          {enabled ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
        </span>
        <span className="hidden items-center gap-1.5 sm:inline-flex">
          {enabled ? (
            <span className="flex h-3 items-end gap-0.5" aria-hidden>
              <span className="animate-eq h-full w-0.5 origin-bottom rounded-full bg-aura" />
              <span className="animate-eq h-full w-0.5 origin-bottom rounded-full bg-sunset-pink [animation-delay:0.25s]" />
              <span className="animate-eq h-full w-0.5 origin-bottom rounded-full bg-beacon [animation-delay:0.5s]" />
            </span>
          ) : (
            <Sparkles className="size-3 text-aura/75" />
          )}
          <span className="text-[11px] tracking-wide text-foreground/85">
            {enabled ? MOODS[mood].label : "Soundtrack"}
          </span>
        </span>
      </button>

      {enabled && (
        <div
          className={`flex items-center overflow-hidden transition-all duration-300 ${
            expanded ? "w-20 opacity-100" : "w-0 opacity-0 md:w-16 md:opacity-90"
          }`}
        >
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Music volume"
            className="h-1 w-full cursor-pointer accent-thread"
          />
        </div>
      )}
    </div>
  );
}
