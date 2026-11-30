/**
 * Every piece of text, media path, and link on the portfolio lives in this file.
 * Static scene artwork is read from public/scenes/<filename>.
 * Google Flow video interludes are read from public/scenes/videos/<filename>.
 */

export const scenes = {
  heroDaySky: "/scenes/hero-day-sky.jpg",
  nightCometSky: "/scenes/night-comet-sky.jpg",
  characterStage1: "/scenes/character-stage-1.jpg",
  characterStage2: "/scenes/character-stage-2.jpg",
  characterStage3: "/scenes/character-stage-3.jpg",
  tokyoGoldenHour: "/scenes/tokyo-golden-hour.jpg",
  railwayCrossing: "/scenes/railway-crossing.jpg",
  commuterTrain: "/scenes/commuter-train.png",
  sakuraMountains: "/scenes/sakura-mountains.jpg",
  milkywayConstellation: "/scenes/milkyway-constellation.jpg",
  redRibbonSky: "/scenes/red-ribbon-sky.jpg",
  twilightFinale: "/scenes/twilight-finale.jpg",
} as const;

/**
 * Optional Google Flow cinematic videos (16:9 MP4/WebM).
 * Drop files with these exact names into public/scenes/videos/ and they will
 * lazy-load, play only when their scene is visible, and gracefully fall back
 * to the image or painted SVG backdrop when absent.
 */
export const sceneVideos = {
  landingSky: "/scenes/videos/scene-1-landing-sky.mp4",
  meteorShower: "/scenes/videos/scene-2-meteor-shower.mp4",
  citySunset: "/scenes/videos/scene-3-city-sunset.mp4",
  railwayCrossing: "/scenes/videos/scene-4-railway-crossing.mp4",
  mountainTwilight: "/scenes/videos/scene-5-mountain-twilight.mp4",
  redRibbon: "/scenes/videos/scene-6-red-ribbon.mp4",
  nightConstellation: "/scenes/videos/scene-7-night-constellation.mp4",
  twilightEnding: "/scenes/videos/scene-8-twilight-ending.mp4",
} as const;

export type SceneTone = "hero" | "night" | "dusk" | "sunset" | "ember" | "day" | "sakura" | "twilight";
export type PaintVariant =
  | "hero"
  | "night"
  | "figureClose"
  | "figureMid"
  | "figureWide"
  | "city"
  | "rail"
  | "sakura"
  | "milkyway"
  | "sky"
  | "crater";

export const profile = {
  name: "Sharun S",
  shortName: "Sharun",
  role: "Full-Stack & AI Developer",
  introLine: "Welcome to my world.",
  tagline: "Every Journey Begins With a Dream.",
  subTagline: "A creative mind. A digital universe. Countless possibilities.",
  preloaderLine: "Every Layer, One Thread.",
  location: "Tiruthani, Tamil Nadu, India",
  bio: "Pre-final-year Computer Science Engineering student (8.5 CGPA) crafting immersive, animation-rich web interfaces, resilient Java Spring Boot & PostgreSQL backends, and real-time AI experiences.",
  interests: [
    "Full-Stack Architecture",
    "Interactive Motion & 3D Web",
    "Agentic & Voice AI",
    "Algorithms & Problem Solving",
  ],
  email: "sharuns184@gmail.com",
  github: "https://github.com/sharun1711",
  linkedin: "https://www.linkedin.com/in/sharun-s-54988a382",
  instagram: "https://instagram.com",
  resume: "/resume.pdf",
};

export const navLinks = [
  { id: "story", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];

export const story = {
  nightStatement: ["Somewhere Between Imagination", "and Reality..."],
  stageA: "This is where my journey begins.",
  stageB: "From animated frontends to Java Spring Boot & AI systems, I bring ideas to life.",
  mistReveal: "Every Journey Begins With a Dream.",
};

export interface Hotspot {
  id: string;
  name: string;
  /** Position on the artwork, in percent (laptop and desktop). */
  x: number;
  y: number;
  /** Position on the screen, in percent (phones). */
  mx: number;
  my: number;
  eyebrow: string;
  title: string;
  body: string;
  stat: string;
  statLabel: string;
}

export const about = {
  heading: ["A city of small lights,", "each one a story."],
  caption: "Click any glowing light across the skyline to explore my background, craft, and goals.",
  hotspots: [
    {
      id: "horizon-tower",
      name: "Horizon Tower",
      x: 83,
      y: 20,
      mx: 72,
      my: 15,
      eyebrow: "Chapter 01 · Identity",
      title: "Rooted in Computer Science",
      body: "I am Sharun S, a pre-final-year B.E. Computer Science Engineering student at GRT Institute of Engineering and Technology in Tiruthani, Tamil Nadu, combining academic rigor with hands-on software engineering.",
      stat: "8.5 CGPA",
      statLabel: "B.E. Computer Science Engineering",
    },
    {
      id: "elevated-line",
      name: "Elevated Line",
      x: 42,
      y: 78,
      mx: 50,
      my: 64,
      eyebrow: "Chapter 02 · Full-Stack",
      title: "Built from UI to Database",
      body: "I build complete applications end to end — pairing responsive React and Vite frontends with Java Spring Boot microservices, PostgreSQL databases, and smart quota-managed AI backends.",
      stat: "Full-Stack",
      statLabel: "React · Spring Boot · PostgreSQL",
    },
    {
      id: "studio-district",
      name: "Studio District",
      x: 63,
      y: 39,
      mx: 24,
      my: 20,
      eyebrow: "Chapter 03 · AI & Voice",
      title: "Engineering Intelligent Agents",
      body: "From real-time conversational voice assistants powered by LiveKit and Gemini APIs to study platforms integrating Groq and Gemini, I love turning generative AI into practical, low-latency products.",
      stat: "93%",
      statLabel: "Oracle Agentic AI Certified score",
    },
    {
      id: "night-shift",
      name: "Night Shift",
      x: 35,
      y: 64,
      mx: 22,
      my: 74,
      eyebrow: "Chapter 04 · Algorithms",
      title: "Sharpening Core Foundations",
      body: "Strong software starts with clean problem solving. I sharpen data structures and algorithmic thinking daily on LeetCode using Java and Python to write fast, maintainable code.",
      stat: "50+",
      statLabel: "LeetCode problems solved",
    },
    {
      id: "open-source",
      name: "Skyline Observatory",
      x: 94,
      y: 38,
      mx: 80,
      my: 78,
      eyebrow: "Chapter 05 · Vision",
      title: "Where Storytelling Meets Code",
      body: "Inspired by cinematic animation and visual storytelling, my goal is to join engineering teams where I can build memorable, interactive software and scalable AI-driven products.",
      stat: "2026+",
      statLabel: "ready for SDE & Full-Stack roles",
    },
  ] satisfies Hotspot[],
};

export interface Station {
  id: string;
  year: string;
  label: string;
  role: string;
  company: string;
  range: string;
  bullets: string[];
  stack: string[];
}

export const experience = {
  heading: ["Every milestone, a", "station on the line."],
  caption: "Select a station along the railway track to pause the journey and inspect each milestone.",
  stations: [
    {
      id: "pals-iit",
      year: "2025",
      label: "PALS · IIT Alumni",
      role: "Technical Series Participant",
      company: "PALS PMO (IIT Alumni Initiative)",
      range: "Sep 2025",
      bullets: [
        "Attended regional technical lectures on applied AI/ML architectures and tech entrepreneurship.",
        "Explored real-world industry case studies bridging academic CS fundamentals with product engineering.",
        "Strengthened system thinking around scalable software and user-centric problem discovery.",
      ],
      stack: ["AI / ML", "System Thinking", "Entrepreneurship"],
    },
    {
      id: "tata-innovent",
      year: "Aug 2026",
      label: "Tata InnoVent-27",
      role: "LabVIEW Workshop Trainee",
      company: "Tata Technologies InnoVent-27",
      range: "Aug 2026",
      bullets: [
        "Completed an intensive 5-day hands-on LabVIEW engineering training workshop.",
        "Built graphical dataflow programs and instrumentation logic aligned with the CLAD certification track.",
        "Collaborated on engineering simulation exercises connecting hardware concepts with software control.",
      ],
      stack: ["LabVIEW", "Dataflow Logic", "Engineering Systems"],
    },
    {
      id: "isro-hackathon",
      year: "Oct 2026",
      label: "ISRO Hackathon",
      role: "Hackathon Competitor",
      company: "ISRO · Bharatiya Antariksh Hackathon 2026",
      range: "Oct 2026",
      bullets: [
        "Competed in the national ISRO Bharatiya Antariksh Hackathon 2026 organized with Hack2skill.",
        "Rapidly prototyped and validated software concepts under tight sprint constraints.",
        "Earned an official Certificate of Participation for end-to-end technical solution design.",
      ],
      stack: ["Rapid Prototyping", "Python", "Problem Solving", "Teamwork"],
    },
    {
      id: "fullstack-builder",
      year: "Present",
      label: "Full-Stack & AI",
      role: "Independent Builder & Internship Applicant",
      company: "ExamMate AI · Voice AI · Open to Internships",
      range: "2026 — Present",
      bullets: [
        "Architected and deployed ExamMate AI using React, Vite, Java Spring Boot, PostgreSQL, Gemini, and Groq APIs.",
        "Built a real-time conversational AI Voice Assistant powered by LiveKit and Gemini APIs.",
        "Actively seeking Software Engineering / Full-Stack Developer internships to deliver production impact.",
      ],
      stack: ["React", "Java Spring Boot", "PostgreSQL", "Gemini API", "LiveKit"],
    },
  ] satisfies Station[],
};

export interface Credential {
  id: string;
  kicker: string;
  title: string;
  org: string;
  period: string;
  detail: string;
  highlights: string[];
}

export const education = {
  heading: ["Lessons learned by", "classroom window light."],
  cards: [
    {
      id: "be-cse",
      kicker: "Undergraduate Degree",
      title: "B.E. Computer Science Engineering",
      org: "GRT Institute of Engineering and Technology",
      period: "Pre-Final Year · 8.5 CGPA",
      detail: "CSE Section B — Focused on software development, data structures, databases, and full-stack web engineering.",
      highlights: ["8.5 CGPA", "DSA & Algorithms", "Full-Stack Projects"],
    },
    {
      id: "ai-cloud-certs",
      kicker: "AI & Cloud Certifications",
      title: "Oracle Agentic AI & AWS GenAI",
      org: "Oracle University · AWS Academy",
      period: "2026",
      detail: "Earned Oracle Agentic AI Certified Foundations Associate with a 93% score alongside AWS Academy Generative AI Foundation.",
      highlights: ["Oracle 93% Score", "Agentic AI", "AWS GenAI Foundation"],
    },
    {
      id: "java-iot-certs",
      kicker: "Java & Systems",
      title: "Red Hat Java Dev & NPTEL IoT",
      org: "Red Hat Academy · NPTEL",
      period: "2026",
      detail: "Certified in Red Hat Application Development for Java and completed NPTEL Introduction to Internet of Things.",
      highlights: ["Red Hat Java", "Spring Boot", "NPTEL IoT Exam"],
    },
  ] satisfies Credential[],
};

export interface Constellation {
  id: string;
  name: string;
  /** Pairs of star ids joined by a line. */
  lines: [string, string][];
}

export interface SkillStar {
  id: string;
  name: string;
  constellation: string;
  /** Position inside the constellation map, in percent. */
  x: number;
  y: number;
  summary: string;
  tools: string[];
}

export const skills = {
  heading: ["Every skill, a star.", "Together, a", "constellation."],
  caption: "Click any glowing star to illuminate its connected constellation and explore tools.",
  defaultStar: "react",
  constellations: [
    {
      id: "frontend",
      name: "Frontend & Motion",
      lines: [
        ["react", "js-ts"],
        ["js-ts", "motion-ui"],
        ["motion-ui", "react"],
      ],
    },
    {
      id: "backend",
      name: "Backend & Data",
      lines: [
        ["spring", "postgres"],
        ["postgres", "apis"],
        ["apis", "spring"],
      ],
    },
    {
      id: "ai",
      name: "AI & Voice Systems",
      lines: [
        ["gemini-groq", "livekit"],
        ["livekit", "agentic"],
        ["agentic", "gemini-groq"],
      ],
    },
    {
      id: "foundations",
      name: "Languages & CS Core",
      lines: [
        ["java-python", "dsa"],
        ["dsa", "tools"],
      ],
    },
  ] satisfies Constellation[],
  stars: [
    {
      id: "react",
      name: "React & Vite",
      constellation: "frontend",
      x: 12,
      y: 34,
      summary: "Component-driven, high-speed interfaces with responsive layouts, smooth state flows, and modular design.",
      tools: ["React", "Vite", "TypeScript", "TanStack Router"],
    },
    {
      id: "js-ts",
      name: "JavaScript & Web",
      constellation: "frontend",
      x: 25,
      y: 13,
      summary: "Modern ESNext JavaScript, semantic HTML5, and expressive CSS3 engineered for performance across devices.",
      tools: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      id: "motion-ui",
      name: "Cinematic Motion & UI",
      constellation: "frontend",
      x: 31,
      y: 47,
      summary: "Scroll-directed camera choreography, glassmorphic interfaces, canvas particles, and anime-inspired visual polish.",
      tools: ["GSAP", "ScrollTrigger", "Lenis", "Canvas / WebGL"],
    },
    {
      id: "spring",
      name: "Java Spring Boot",
      constellation: "backend",
      x: 49,
      y: 19,
      summary: "Structured, enterprise-ready Java backend services with clean layering, validation, and quota management.",
      tools: ["Java", "Spring Boot", "Maven", "Red Hat Java"],
    },
    {
      id: "postgres",
      name: "PostgreSQL & Data",
      constellation: "backend",
      x: 63,
      y: 39,
      summary: "Relational schema design, efficient indexing, and dependable persistence for full-stack applications.",
      tools: ["PostgreSQL", "SQL", "JPA / Hibernate", "Data Modeling"],
    },
    {
      id: "apis",
      name: "REST & Quota Systems",
      constellation: "backend",
      x: 47,
      y: 53,
      summary: "Clean API contracts with per-user daily rate limiting designed to maximize free-tier cloud & AI quotas.",
      tools: ["REST APIs", "Rate Limiting", "JSON", "Local Storage"],
    },
    {
      id: "gemini-groq",
      name: "Gemini & Groq APIs",
      constellation: "ai",
      x: 77,
      y: 15,
      summary: "Integrating fast LLM inference pipelines for study generation, smart Q&A, and interactive assistants.",
      tools: ["Gemini API", "Groq API", "Prompt Engineering", "Streaming"],
    },
    {
      id: "livekit",
      name: "Real-Time Voice AI",
      constellation: "ai",
      x: 91,
      y: 31,
      summary: "Building low-latency bidirectional voice assistants that respond naturally in real time.",
      tools: ["LiveKit", "WebRTC", "Web Audio API", "Voice Agents"],
    },
    {
      id: "agentic",
      name: "Agentic AI Design",
      constellation: "ai",
      x: 80,
      y: 48,
      summary: "Certified in Oracle Agentic AI and AWS Generative AI principles for multi-step intelligent workflows.",
      tools: ["Oracle Agentic AI", "AWS GenAI", "Latency Tuning"],
    },
    {
      id: "java-python",
      name: "Java & Python",
      constellation: "foundations",
      x: 25,
      y: 77,
      summary: "Versatile core languages spanning backend services, automation utilities, AI prototypes, and coding challenges.",
      tools: ["Java", "Python", "OOP", "Scripting"],
    },
    {
      id: "dsa",
      name: "DSA & Problem Solving",
      constellation: "foundations",
      x: 44,
      y: 84,
      summary: "Consistent algorithmic training with 50+ LeetCode problems solved across trees, graphs, DP, and arrays.",
      tools: ["LeetCode (50+)", "Data Structures", "Algorithms", "Complexity"],
    },
    {
      id: "tools",
      name: "Dev Tools & Creative",
      constellation: "foundations",
      x: 61,
      y: 72,
      summary: "Streamlined engineering workflow paired with visual storyboarding and creative direction.",
      tools: ["VS Code", "Git & GitHub", "LabVIEW", "Storyboarding"],
    },
  ] satisfies SkillStar[],
};

export type ProjectCategory = "All" | "Full Stack" | "AI Applications" | "Creative Web" | "Developer Tools";

export interface Project {
  id: string;
  title: string;
  summary: string;
  tag: string;
  category: Exclude<ProjectCategory, "All">;
  image: string;
  /** Optional preview video path in public/scenes/projects/ */
  video?: string;
  /** Painted fallback shown until the thumbnail exists. */
  tone: SceneTone;
  paint: PaintVariant;
  overview: string;
  features: string[];
  role: string;
  year: string;
  metric: string;
  stack: string[];
  liveUrl: string;
  sourceUrl: string;
}

export const projects = {
  eyebrow: "The Anime Memory Gallery",
  heading: "Stories tied together by one thread.",
  categories: ["All", "Full Stack", "AI Applications", "Creative Web", "Developer Tools"] as ProjectCategory[],
  items: [
    {
      id: "exammate-ai",
      title: "ExamMate AI",
      summary: "Full-stack AI exam preparation workspace with smart quota management.",
      tag: "Full Stack · AI",
      category: "Full Stack",
      image: "/scenes/projects/exammate-ai.jpg",
      tone: "twilight",
      paint: "city",
      overview:
        "A deployed full-stack study companion that combines a fast React + Vite interface with a Java Spring Boot and PostgreSQL backend, orchestrating Gemini and Groq APIs with per-user daily quota controls.",
      features: [
        "Dual-provider AI inference powered by Gemini and Groq APIs",
        "Per-user daily usage tracking & quota protection on PostgreSQL",
        "Responsive React + Vite interface with local session history",
      ],
      role: "Full-Stack Developer",
      year: "2026",
      metric: "Deployed Full-Stack App",
      stack: ["React", "Vite", "Java Spring Boot", "PostgreSQL", "Gemini API", "Groq API"],
      liveUrl: "https://github.com/sharun1711",
      sourceUrl: "https://github.com/sharun1711",
    },
    {
      id: "ai-voice-assistant",
      title: "Real-Time AI Voice Assistant",
      summary: "Live conversational voice agent with low-latency audio streaming.",
      tag: "Voice AI",
      category: "AI Applications",
      image: "/scenes/projects/ai-voice-assistant.jpg",
      tone: "night",
      paint: "night",
      overview:
        "An interactive real-time voice assistant engineered with LiveKit and Gemini APIs, enabling natural two-way spoken conversations with responsive audio turn-taking.",
      features: [
        "Real-time WebRTC voice transport powered by LiveKit",
        "Context-aware conversational responses via Gemini API",
        "Deployed architecture tuned for smooth turn-taking latency",
      ],
      role: "AI & Full-Stack Engineer",
      year: "2026",
      metric: "Real-Time Streaming",
      stack: ["LiveKit", "Gemini API", "Python", "WebRTC"],
      liveUrl: "https://github.com/sharun1711",
      sourceUrl: "https://github.com/sharun1711",
    },
    {
      id: "student-care-ai",
      title: "Student Care AI Assistant",
      summary: "Low-latency conversational support prototype tailored for students.",
      tag: "Agentic AI",
      category: "AI Applications",
      image: "/scenes/projects/student-care-ai.jpg",
      tone: "sakura",
      paint: "sakura",
      overview:
        "A student-focused AI assistant prototype designed to answer academic and campus queries quickly, with targeted optimizations to minimize text response latency.",
      features: [
        "Prompt and pipeline optimization for faster first-token response",
        "Clean student-friendly conversational UI",
        "Modular backend ready for institutional knowledge bases",
      ],
      role: "Creator & Developer",
      year: "2026",
      metric: "Reduced Text Latency",
      stack: ["Python", "AI APIs", "React", "REST"],
      liveUrl: "https://github.com/sharun1711",
      sourceUrl: "https://github.com/sharun1711",
    },
    {
      id: "code-image-bridge",
      title: "Code ↔ Image Converter",
      summary: "Browser & Java utility converting code and prompts to images and back.",
      tag: "Dev Utility",
      category: "Developer Tools",
      image: "/scenes/projects/code-image-bridge.jpg",
      tone: "sunset",
      paint: "rail",
      overview:
        "A clever developer tool built with Java and browser APIs to encode source code and prompts into structured images and decode uploaded images back into clean text — streamlining workflows on capped free AI tools.",
      features: [
        "Lossless Code-to-Image rendering and Image-to-Code extraction",
        "Lightweight browser interface paired with Java processing",
        "Built for rapid cross-device developer workflows",
      ],
      role: "Tool Architect",
      year: "2026",
      metric: "In Active Build",
      stack: ["Java", "JavaScript", "HTML5 Canvas", "VS Code"],
      liveUrl: "https://github.com/sharun1711",
      sourceUrl: "https://github.com/sharun1711",
    },
    {
      id: "red-thread-portfolio",
      title: "Red Thread Reverie",
      summary: "Your Name-inspired cinematic scroll-directed interactive portfolio.",
      tag: "Creative Web",
      category: "Creative Web",
      image: "/scenes/projects/red-thread-portfolio.jpg",
      tone: "dusk",
      paint: "figureWide",
      overview:
        "A story-driven personal universe blending GSAP ScrollTrigger camera transitions, Lenis inertia scrolling, Google Flow video interludes, constellation navigation, and a scene-adaptive Web Audio soundtrack.",
      features: [
        "Pinned scroll-scrubbed multi-scene film timeline",
        "Lazy-loaded Google Flow 16:9 anime video backdrop engine",
        "Scene-adaptive Web Audio soundtrack with interactive easter eggs",
      ],
      role: "Designer & Developer",
      year: "2026",
      metric: "8 Cinematic Scenes",
      stack: ["React", "TypeScript", "GSAP", "Lenis", "Tailwind CSS", "Web Audio"],
      liveUrl: "https://github.com/sharun1711",
      sourceUrl: "https://github.com/sharun1711",
    },
    {
      id: "rose-milk-storyboard",
      title: "A Promise of Rose Milk",
      summary: "18-page manga storyboard blueprint translating a dream into visual panels.",
      tag: "Storyboarding",
      category: "Creative Web",
      image: "/scenes/projects/rose-milk-storyboard.jpg",
      tone: "night",
      paint: "milkyway",
      overview:
        "A creative storytelling and visual pacing project turning a college dream into an 18-page line-by-line manga storyboard blueprint — easily replaceable with future interactive showcase builds.",
      features: [
        "Complete 18-page panel-by-panel visual direction",
        "Atmospheric anime pacing, lighting notes, and emotional beats",
        "Drop-in template slot ready for future web experiments",
      ],
      role: "Writer & Storyboarder",
      year: "2026",
      metric: "18-Page Blueprint",
      stack: ["Visual Direction", "Storyboarding", "Creative Writing"],
      liveUrl: "https://github.com/sharun1711",
      sourceUrl: "https://github.com/sharun1711",
    },
  ] satisfies Project[],
};

export const contact = {
  heading: "Every Journey Has a Beginning. Let's Create Something Extraordinary.",
  subline: "Open to Software Engineering & Full-Stack Internships, AI collaborations, and ambitious ideas.",
  signoff: "Until Our Paths Cross Again...",
};

export const easterEggs = {
  cometMessage: "✦ A passing comet splits the twilight — make a wish. Every great product starts as a spark in the sky.",
  ribbonMessage: "✦ Musubi — the braided red thread ties time, ideas, and people together across every line of code.",
};
