"use client";

import React, { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import { Terminal as TerminalIcon, Sparkles, X, Minimize2, Maximize2 } from "lucide-react";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "../sections/section-header";

type HistoryItem = {
  type: "system" | "user" | "success" | "error";
  text: string;
};

const INITIAL_HISTORY: HistoryItem[] = [
  {
    type: "system",
    text: "Prince Kumar CLI [Version 2.4.0 (x86_64-linux-gnu)]\nType 'help' to view available commands, or try 'sudo hire prince' 🚀",
  },
];

export default function DeveloperTerminal() {
  const [history, setHistory] = useState<HistoryItem[]>(INITIAL_HISTORY);
  const [inputVal, setInputVal] = useState("");
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(null);

    const lower = trimmed.toLowerCase();
    const newItems: HistoryItem[] = [{ type: "user", text: trimmed }];

    switch (lower) {
      case "help":
        newItems.push({
          type: "system",
          text: `Available CLI commands:
  whoami       - Display Prince's bio & background
  skills       - List primary tech stack & tools
  projects     - List 8 production & featured apps
  experience   - View work experience & internships
  education    - Academic degree & institutions
  achievements - Hackathons & coding recognitions
  resume       - Open Prince's official PDF resume
  contact      - Direct email, GitHub & LinkedIn links
  sudo hire prince - Initiate hiring sequence 🎉
  clear        - Clear console window`,
        });
        break;

      case "whoami":
      case "about":
        newItems.push({
          type: "system",
          text: `PRINCE KUMAR - Full Stack & Mobile App Developer
Based in Haryana, India.
Specializing in React, Node.js, Express, Firebase, Capacitor (Android APKs), WebSockets & WASM.
Shipped production hyperlocal marketplace platforms (247Shop/Asili247) connecting neighborhood merchants to buyers with live Razorpay payments and Google Play publishing.`,
        });
        break;

      case "skills":
        newItems.push({
          type: "system",
          text: `[Frontend]  React.js, Next.js, Vite, TypeScript, Tailwind CSS, HTML5, CSS3
[Backend]   Node.js, Express.js, MongoDB, Firebase, MySQL, REST APIs, Socket.io
[Mobile]    Capacitor (Android APKs, Google Play Store Publishing)
[DevOps]    GitHub Actions CI/CD, Vercel, Render, Backblaze B2, FCM
[Languages] JavaScript (ES6+), C++, Python, SQL`,
        });
        break;

      case "projects":
        newItems.push({
          type: "system",
          text: `[1]  Splitshare-Pro:   Bill splitter w/ UPI QR (split-share-puce.vercel.app)
[2]  CutPulse:         WASM video splitter (cutpulse-eight.vercel.app)
[3]  StoryPulse:       Social publishing platform (storypulse-sable.vercel.app)
[4]  KeyScout:         SEO Keyword Discovery Suite (key-scout.vercel.app)
[5]  Neech_Praani420:  11-zone interactive digital world (neechpraani420.vercel.app)
[6]  Bingo Royale:     Multiplayer bingo arena (bingo-royale-bay.vercel.app)
[7]  Bunk-O-Meter:     Smart attendance dashboard (bunk-o-meter.vercel.app)
[8]  Mini Games Hub:   10+ arcade games + APK (mini-games-hub-two.vercel.app)
[9]  Vartalap:         Real-time MERN chat w/ Socket.io (Render)
[10] Ganit-Ghar:       150-level gamified math suite (ganit-ghar.vercel.app)
[11] Khel Ghar:        20 bilingual kids games (khel-ghar-zeta.vercel.app)
[12] Dice & Coin:      3D dice, coin flip & crypto RNG (dice-coin-olive.vercel.app)`,
        });
        break;

      case "experience":
      case "exp":
        newItems.push({
          type: "system",
          text: `• CommonNext LLP · Full Stack Developer (Promoted from Intern) [Jun 2026 - Present]
  - Shipped 247Shop & Asili247 production marketplaces.
  - Integrated Razorpay live keys & automated Android APK builds via GitHub Actions to Google Play.
• CodSoft · Software Intern, Web Development [Jul 2024 - Aug 2024]
  - Built responsive React UI components & REST endpoints.
• SkillifyMe · AI & Machine Learning Intern [Jul 2025 - Aug 2025]
  - Trained applied models with Scikit-learn, NumPy & Pandas.`,
        });
        break;

      case "education":
      case "edu":
        newItems.push({
          type: "system",
          text: `• Panipat Institute of Engineering & Technology (PIET), Haryana
  B.Tech in Computer Science & Engineering (2022 - 2026) | 7.5 CGPA
• Govt. Sr. Sec. School, Panipat
  12th Non-Medical (HBSE Board) | 91.8%
• Giandeep Public Sr. Sec. School, Panipat
  10th Secondary School | 76.5%`,
        });
        break;

      case "achievements":
        newItems.push({
          type: "system",
          text: `🏆 Team Leader — Smart India Hackathon (SIH 2024) [National Hackathon]
🎖️ Finalist — Code Crafter Competition ('Nyay Room' Legal-Aid platform)
💡 100+ Algorithmic Challenges Solved on LeetCode & GeeksforGeeks`,
        });
        break;

      case "resume":
        window.open("/Prince_Kumar_Resume.pdf", "_blank");
        newItems.push({
          type: "success",
          text: "Opening Prince's PDF resume in a new tab...",
        });
        break;

      case "contact":
        newItems.push({
          type: "system",
          text: `Email:    ${config.email}
LinkedIn: ${config.social.linkedin}
GitHub:   ${config.social.github}
Twitter:  ${config.social.twitter}`,
        });
        break;

      case "sudo hire prince":
      case "hire prince":
      case "hire":
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch {}
        newItems.push({
          type: "success",
          text: `🎉 EXCELLENT DECISION!
Prince Kumar is available for Full-Time Roles and Remote Software Engineering Opportunities.
👉 Direct Email: ${config.email}
👉 LinkedIn:     ${config.social.linkedin}
Let's build something phenomenal together!`,
        });
        break;

      case "clear":
      case "cls":
        setHistory([]);
        setInputVal("");
        return;

      default:
        newItems.push({
          type: "error",
          text: `bash: command not found: ${trimmed}. Type 'help' for a list of available commands.`,
        });
        break;
    }

    setHistory((prev) => [...prev, ...newItems]);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!commandHistory.length) return;
      const nextIdx = historyIndex === null ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(commandHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === null) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= commandHistory.length) {
        setHistoryIndex(null);
        setInputVal("");
      } else {
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[nextIdx]);
      }
    }
  };

  return (
    <SectionWrapper id="terminal" className="flex flex-col items-center justify-center py-20">
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="terminal"
          title="Developer Terminal"
          desc="Interactive CLI sandbox. Run commands or type 'help'."
          className="mb-8 md:mb-10"
        />

        {/* Terminal Window */}
        <div
          className="w-full rounded-2xl border border-border/80 bg-zinc-950 text-zinc-100 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800 select-none">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-red-500/80 inline-block" />
              <span className="size-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="size-3 rounded-full bg-green-500/80 inline-block" />
              <span className="ml-2 text-xs text-zinc-400 font-medium flex items-center gap-1.5">
                <TerminalIcon className="size-3.5 text-primary" />
                prince@terminal:~
              </span>
            </div>
            <div className="text-[11px] text-zinc-400">bash</div>
          </div>

          {/* Terminal Output Area */}
          <div className="p-4 sm:p-6 min-h-[320px] max-h-[460px] overflow-y-auto space-y-3">
            {history.map((item, i) => (
              <div key={i} className="leading-relaxed">
                {item.type === "user" ? (
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <span className="text-emerald-400">prince@portfolio:~$</span>
                    <span>{item.text}</span>
                  </div>
                ) : item.type === "error" ? (
                  <div className="text-red-400 whitespace-pre-wrap">{item.text}</div>
                ) : item.type === "success" ? (
                  <div className="text-emerald-400 font-medium whitespace-pre-wrap">{item.text}</div>
                ) : (
                  <div className="text-zinc-300 whitespace-pre-wrap">{item.text}</div>
                )}
              </div>
            ))}

            {/* Live Input Line */}
            <div className="flex items-center gap-2 pt-1 text-primary">
              <span className="text-emerald-400 shrink-0">prince@portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none text-zinc-100 placeholder:text-zinc-600 font-mono text-xs sm:text-sm"
                placeholder="Type 'help' or 'sudo hire prince'..."
                autoComplete="off"
                spellCheck="false"
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
