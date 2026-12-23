import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Live Demo
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"}>
            GitHub Repository
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  firebase: brand("Firebase", "firebase-mono.svg"),
  socketio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  capacitor: {
    title: "Capacitor",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Cap</span>,
  },
  android: {
    title: "Android APK",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">APK</span>,
  },
  wasm: {
    title: "WebAssembly",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">WASM</span>,
  },
  upi: {
    title: "UPI Integration",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">UPI</span>,
  },
  seo: {
    title: "SEO Analytics",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">SEO</span>,
  },
  pwa: {
    title: "Offline PWA",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">PWA</span>,
  },
  audio: {
    title: "Web Audio API",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">SFX</span>,
  },
  motion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">FM</span>,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "splitshare-pro",
    category: "Full Stack & Mobile",
    title: "Splitshare-Pro",
    src: "/assets/projects-screenshots/splitshare.svg",
    screenshots: ["splitshare.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.capacitor,
      ],
      backend: [
        PROJECT_SKILLS.socketio,
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.upi,
      ],
    },
    live: "https://split-share-puce.vercel.app",
    github: "https://github.com/Prince3636/Splitshare-Pro",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A modern, mobile-first bill splitting application with real-time group sync.
          </TypographyP>
          <TypographyP className="font-mono">
            Features real-time expense approvals, multi-UPI QR barcodes, trip kitty pool &amp; 1-click
            WhatsApp settlements. Packaged for Android with Capacitor and synced in real-time with WebSockets.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Architectural Highlights</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>Real-time expense sync with WebSockets across multiple concurrent users</li>
            <li>Dynamic multi-UPI QR code generation for instant bank payments</li>
            <li>Trip kitty pool management with 1-click WhatsApp balance settlements</li>
            <li>Mobile-optimized progressive design packaged for Android via Capacitor</li>
          </ul>

          <TypographyH3 className="my-4 mt-8">System Architecture</TypographyH3>
          <p className="font-mono mb-4 text-sm text-muted-foreground">
            Pipeline: React Mobile UI &rarr; Capacitor Native Bridge &rarr; WebSocket Broadcast &rarr; UPI Barcode Engine &rarr; WhatsApp Webhook.
          </p>
        </div>
      );
    },
  },
  {
    id: "cutpulse",
    category: "Mobile & WASM",
    title: "CutPulse (WASM Video Splitter)",
    src: "/assets/projects-screenshots/cutpulse.svg",
    screenshots: ["cutpulse.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.wasm,
        PROJECT_SKILLS.ffmpeg,
      ],
      backend: [],
    },
    live: "https://cutpulse-eight.vercel.app",
    github: "https://github.com/Prince3636/CutPulse",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            High-performance, privacy-first, client-side video splitter powered by WebAssembly.
          </TypographyP>
          <TypographyP className="font-mono">
            Enables splitting long videos into WhatsApp Status (30s), Instagram Reels, YouTube Shorts,
            or custom chapters directly in the browser with zero server uploads, original stream quality (no re-encoding), and zero watermarks.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Performance &amp; Privacy</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>100% Client-side video processing powered by WebAssembly (FFmpeg WASM)</li>
            <li>Zero server uploads guaranteeing absolute user video privacy</li>
            <li>Lossless stream copy splitting (no re-encoding, ultra-fast exports)</li>
            <li>Auto-segmentation presets for WhatsApp Status, Reels, and Shorts</li>
          </ul>

          <TypographyH3 className="my-4 mt-8">Processing Pipeline</TypographyH3>
          <p className="font-mono mb-4 text-sm text-muted-foreground">
            Browser Video Drop &rarr; WebAssembly Worker &rarr; FFmpeg Core Stream &rarr; Lossless Slice Engine &rarr; Local Blob Export.
          </p>
        </div>
      );
    },
  },
  {
    id: "storypulse",
    category: "Full Stack SaaS",
    title: "StoryPulse (Social Publishing)",
    src: "/assets/projects-screenshots/storypulse.svg",
    screenshots: ["storypulse.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.capacitor,
        PROJECT_SKILLS.android,
      ],
      backend: [
        PROJECT_SKILLS.firebase,
        PROJECT_SKILLS.node,
      ],
    },
    live: "https://storypulse-sable.vercel.app/#/feed",
    github: "https://github.com/Prince3636",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Social publishing platform for web and Android with cloud media storage.
          </TypographyP>
          <TypographyP className="font-mono">
            A social publishing platform where writers publish stories, articles, and readers engage with them.
            Built with React and Vite, authentication &amp; database via Firebase, media storage on Backblaze B2,
            and mobile build using Capacitor. Deployed live on Vercel and Render.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Core Features</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>Rich article publishing editor with live preview and markdown support</li>
            <li>Cloud media pipeline powered by Backblaze B2 object storage</li>
            <li>Multi-role user authentication and interactive social engagement feeds</li>
            <li>Cross-platform deployment across Web (Vercel) and Android (Capacitor)</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "keyscout",
    category: "AI & Analytics",
    title: "KeyScout (SEO Discovery Suite)",
    src: "/assets/projects-screenshots/keyscout.svg",
    screenshots: ["keyscout.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.seo,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
      ],
    },
    live: "https://key-scout.vercel.app",
    github: "https://github.com/Prince3636/KeyScout",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Fast, production-grade SEO Keyword Discovery &amp; Explorer Suite.
          </TypographyP>
          <TypographyP className="font-mono">
            Features Google Live Autocomplete, SERP competitor audit, Hinglish intent clustering, Schema generator,
            and saved keyword lists with CSV/Markdown exports. Engineered with LRU caching and single-flight request coalescing.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Discovery &amp; Analytics</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>Google, YouTube, Hinglish, Amazon &amp; Bing autocomplete discovery engine</li>
            <li>Hinglish intent clustering algorithm with 0–100 opportunity scoring</li>
            <li>SERP competitor overview with DR/UR, backlinks &amp; snippet previewer</li>
            <li>JSON-LD FAQPage Schema generator, LRU cache &amp; IP rate limiting</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "neech-praani420",
    category: "Creative & 3D Web",
    title: "Neech_Praani420",
    src: "/assets/projects-screenshots/neechpraani.svg",
    screenshots: ["neechpraani.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.motion,
        PROJECT_SKILLS.audio,
      ],
      backend: [],
    },
    live: "https://neechpraani420.vercel.app",
    github: "https://github.com/Prince3636/Neech_Praani420",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Next-generation interactive digital world &amp; creative headquarters.
          </TypographyP>
          <TypographyP className="font-mono">
            Designed with a cybernetic retro-futuristic aesthetic, featuring an 11-zone homepage,
            an interactive mascot companion, 14 deep-dive project pages, and an Experiment Lab with procedural Web Audio synthesis.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>11-zone interactive universe with animated &quot;Praani&quot; cyber-alien companion</li>
            <li>Interactive Experiment Lab: 3D dice roller, coin flipper &amp; 8-bit synth matrix</li>
            <li>Dynamic deep-dive project routes for 14 flagship web and mobile apps</li>
            <li>Built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion &amp; Web Audio API</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "bingo-royale",
    category: "Multiplayer Web Game",
    title: "Bingo Royale",
    src: "/assets/projects-screenshots/bingoroyale.svg",
    screenshots: ["bingoroyale.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.socketio,
      ],
    },
    live: "https://bingo-royale-bay.vercel.app",
    github: "https://github.com/Prince3636/Bingo-Royale",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A real-time multiplayer bingo game with room-based gameplay.
          </TypographyP>
          <TypographyP className="font-mono">
            Features room-based gameplay, AI bot support, reconnection grace periods, live state synchronization,
            Redis adapter scaling support, and a Neo-Brutalist responsive UI.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Multiplayer Mechanics</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>Dynamic multiplayer game rooms with custom shareable room codes &amp; AI bots</li>
            <li>Real-time synchronized board state with 60s reconnect session restoration</li>
            <li>Rate-limited in-game chat and horizontal scaling via Socket.io Redis adapter</li>
            <li>Neo-Brutalist UI with light/dark themes, sound FX &amp; celebratory animations</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "bunk-o-meter",
    category: "Productivity & Mobile",
    title: "Bunk-O-Meter",
    src: "/assets/projects-screenshots/bunkometer.svg",
    screenshots: ["bunkometer.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.capacitor,
        PROJECT_SKILLS.pwa,
      ],
      backend: [],
    },
    live: "https://bunk-o-meter.vercel.app/",
    github: "https://github.com/Prince3636",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Smart offline-first college student attendance dashboard &amp; safe bunk advisor.
          </TypographyP>
          <TypographyP className="font-mono">
            Tracks subject-wise attendance thresholds, calculates exact safe bunks or mandatory catch-up classes
            to maintain 75% criteria, manages weekly timetables, and simulates target CGPA goals.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>100% client-side privacy-first IndexedDB storage with JSON backup export/import</li>
            <li>Dynamic Safe Bunk Algorithm with Green, Amber &amp; Critical Red zone alerts</li>
            <li>Weekly timetable manager with Capacitor Local Notification reminders</li>
            <li>Offline PWA &amp; native Android APK powered by React 19 and Capacitor 8</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "mini-games-hub",
    category: "Games & Mobile",
    title: "Mini Games Hub",
    src: "/assets/projects-screenshots/minigameshub.svg",
    screenshots: ["minigameshub.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.motion,
        PROJECT_SKILLS.capacitor,
        PROJECT_SKILLS.audio,
      ],
      backend: [],
    },
    live: "https://mini-games-hub-two.vercel.app/",
    github: "https://github.com/Prince3636",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Arcade collection packing 10+ casual games into a web app and compact Android APK.
          </TypographyP>
          <TypographyP className="font-mono">
            Delivers 60fps HTML5 Canvas animations, native Android haptic feedback, Web Audio synthesizers,
            and instant ad-free playability under a 12MB APK footprint.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Arcade Features</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>10+ casual arcade games spanning memory, puzzles, agility &amp; reflexes</li>
            <li>Code-split game modules with compact APK size under 12MB</li>
            <li>Native device haptics &amp; procedural Web Audio API sound effects</li>
            <li>High-score tracking, streak rewards &amp; offline-ready playback</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "vartalap",
    category: "Real-Time Full Stack",
    title: "Vartalap (Messaging App)",
    src: "/assets/projects-screenshots/vartalap.svg",
    screenshots: ["vartalap.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.capacitor,
        PROJECT_SKILLS.android,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.socketio,
        PROJECT_SKILLS.mongo,
      ],
    },
    live: "https://full-stack-chat-app-z6xg.onrender.com",
    github: "https://github.com/Prince3636/Full-Stack-Chat-App",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Real-time messaging application with live presence and secure authentication.
          </TypographyP>
          <TypographyP className="font-mono">
            Enables users to connect instantly with live chat, online user tracking, and secure JWT authentication.
            Features a React frontend, Express.js backend with Socket.io, and Android build through Capacitor.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Engineering Details</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>Bidirectional instant messaging with sub-100ms latency via Socket.io</li>
            <li>Live user presence status (online/offline indicators) and typing signals</li>
            <li>Protected REST API routes with JWT and HTTP-only cookie security</li>
            <li>Mobile APK packaging powered by Capacitor for native Android deployment</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "ganit-ghar",
    category: "EdTech & Web App",
    title: "Ganit-Ghar",
    src: "/assets/projects-screenshots/ganitghar.svg",
    screenshots: ["ganitghar.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.pwa,
        PROJECT_SKILLS.audio,
      ],
      backend: [],
    },
    live: "https://ganit-ghar.vercel.app",
    github: "https://github.com/Prince3636/Ganit-Ghar",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Gamified offline math learning suite with 150 progressive levels &amp; 4 mini-games.
          </TypographyP>
          <TypographyP className="font-mono">
            Interactive math learning platform featuring 15 comprehensive topics with 10 progressive
            difficulty levels each, synthesized background music, daily streak rewards, and 100% offline PWA support.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Platform Features</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>Curriculum of 15 structured math subjects across 150 calibrated levels</li>
            <li>4 dynamic math arcade mini-games testing speed and numerical reflexes</li>
            <li>Offline procedural synthesized BGM &amp; sound effects via Web Audio API</li>
            <li>Daily streaks, badges &amp; lightweight mobile-first offline PWA shell</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "khel-ghar",
    category: "EdTech & Games",
    title: "Khel Ghar",
    src: "/assets/projects-screenshots/khelghar.svg",
    screenshots: ["khelghar.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.pwa,
        PROJECT_SKILLS.audio,
      ],
      backend: [],
    },
    live: "https://khel-ghar-zeta.vercel.app/",
    github: "https://github.com/Prince3636",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Interactive Hindi &amp; English educational gaming suite for young learners.
          </TypographyP>
          <TypographyP className="font-mono">
            Packs 20 vibrant activities across creative drawing, animal voice recognition, fruit catching,
            and alphabet puzzles with bilingual voice narration and zero advertisements.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Learning Highlights</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>20 interactive games including Rang Bharo Studio, Phal Pakdo &amp; Pyara Dost</li>
            <li>Bilingual Hindi &amp; English voice narration powered by Web Speech API</li>
            <li>Finger-painting HTML5 Canvas studio tuned for tablets and phones</li>
            <li>100% child-safe experience with zero ads or tracking scripts</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "dice-coin-toolkit",
    category: "Mobile Utility",
    title: "Dice & Coin Toolkit",
    src: "/assets/projects-screenshots/dicecoin.svg",
    screenshots: ["dicecoin.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.motion,
        PROJECT_SKILLS.capacitor,
        PROJECT_SKILLS.pwa,
      ],
      backend: [],
    },
    live: "https://dice-coin-olive.vercel.app/",
    github: "https://github.com/Prince3636",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Tactile offline-first 3D dice roller, physics coin flipper &amp; crypto RNG toolkit.
          </TypographyP>
          <TypographyP className="font-mono">
            Built for tabletop gaming and instant decision making with simulated 3D pip dice rolling (1–6 dice),
            physics coin flips with acoustic feedback, haptics, and unbiased cryptographic randomness.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Utility Highlights</TypographyH3>
          <ul className="list-disc list-inside space-y-2 font-mono text-sm text-muted-foreground">
            <li>3D dot pip dice rolling and spring-physics animations for up to 6 dice</li>
            <li>Authentic coin flip sound effects &amp; Capacitor Haptics vibration feedback</li>
            <li>Cryptographically secure RNG using crypto.getRandomValues()</li>
            <li>Zero network permissions required with instant offline launch</li>
          </ul>
        </div>
      );
    },
  },
];

export default projects;
