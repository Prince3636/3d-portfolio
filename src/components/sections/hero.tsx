"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "React & Node.js Engineer",
  "Android & Mobile App Dev",
  "Problem Solver (100+ DSA)",
];

const STATS = [
  { value: "5+ Months", label: "Production Exp" },
  { value: "12+ Shipped", label: "Web & Mobile Apps" },
  { value: "1 Published", label: "Google Play Store" },
  { value: "100+ Solved", label: "LeetCode & GFG" },
];

function TypewriterRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayedText.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayedText(current.slice(0, displayedText.length + 1));
      }, 70);
    } else if (!isDeleting && displayedText.length === current.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(current.slice(0, displayedText.length - 1));
      }, 35);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <span className="text-primary font-semibold font-mono tracking-tight">
      {displayedText}
      <span className="animate-pulse ml-0.5 text-primary">|</span>
    </span>
  );
}

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-[100dvh] flex flex-col justify-center py-14 md:py-10")}>
      <div className="grid md:grid-cols-2 h-full items-center">
        <div
          className={cn(
            "z-[2]",
            "col-span-1",
            "flex flex-col justify-center items-center md:items-start",
            "px-6 sm:px-10 md:px-12 lg:px-16"
          )}
        >
          <div className="flex flex-col max-w-xl">
            <div>
              {/* Live Availability Badge */}
              <Blur animate={!isLoading} delay={0.5}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold mb-3.5 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Available for Full-Time Roles &amp; Remote Work</span>
                </div>
              </Blur>

              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start font-medium text-base sm:text-lg md:text-xl text-slate-500 dark:text-zinc-400",
                    "cursor-default whitespace-nowrap tracking-wide"
                  )}
                >
                  Hi, I am
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "font-extrabold tracking-tight text-foreground font-display text-left my-2.5",
                        "text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05]",
                        "cursor-default drop-shadow-sm"
                      )}
                    >
                      <span className="block">{config.author.split(" ")[0]}</span>
                      <span className="block bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
                        {config.author.split(" ")[1]}
                      </span>
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    theres something waiting for you in devtools
                  </TooltipContent>
                </Tooltip>
              </Blur>

              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start mt-2 font-medium text-base sm:text-lg md:text-xl text-slate-500 dark:text-zinc-400",
                    "cursor-default whitespace-nowrap flex items-center gap-2"
                  )}
                >
                  <span>A</span> <TypewriterRoles />
                </p>
              </Blur>
            </div>

            {/* Action Buttons in a clean cohesive flex row */}
            <div className="mt-7 flex flex-wrap items-center gap-3 w-fit">
              <Link
                href={"/Prince_Kumar_Resume.pdf"}
                target="_blank"
              >
                <Box animate={!isLoading} delay={1.8}>
                  <Button className="flex items-center gap-2 h-11 px-6 text-sm font-semibold shadow-md">
                    <File size={18} />
                    <span>Resume</span>
                  </Button>
                </Box>
              </Link>
              <Link href={"#contact"}>
                <Button
                  variant={"outline"}
                  className="h-11 px-6 text-sm font-semibold"
                >
                  Hire Me
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Link
                  href={config.social.github}
                  target="_blank"
                  className="cursor-can-hover"
                >
                  <Button variant={"outline"} size="icon" className="size-11">
                    <SiGithub size={18} />
                  </Button>
                </Link>
                <Link
                  href={config.social.linkedin}
                  target="_blank"
                  className="cursor-can-hover"
                >
                  <Button variant={"outline"} size="icon" className="size-11">
                    <SiLinkedin size={18} />
                  </Button>
                </Link>
                <Link
                  href={config.social.twitter}
                  target="_blank"
                >
                  <Button variant={"outline"} size="icon" className="size-11">
                    <SiX size={18} />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Proof-of-Work Stats Cards */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-lg">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-xl border border-border/80 bg-card/60 backdrop-blur-md shadow-sm hover:border-primary/50 transition-all hover:-translate-y-0.5"
                >
                  <div className="text-xl sm:text-2xl font-bold font-mono text-foreground tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-muted-foreground font-medium mt-0.5 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-4 left-[50%] translate-x-[-50%] pointer-events-none">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
