"use client";

import React from "react";
import { ACHIEVEMENTS, AchievementItem } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Trophy, Award, Code2 } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const ICONS = [
  <Trophy key="1" className="size-7 text-amber-400" />,
  <Award key="2" className="size-7 text-purple-400" />,
  <Code2 key="3" className="size-7 text-cyan-400" />,
];

const AchievementCard = ({
  item,
  index,
}: {
  item: AchievementItem;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.12, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
      className="h-full"
    >
      <Card
        className={cn(
          "group h-full bg-card text-card-foreground border-border flex flex-col justify-between",
          "hover:border-primary/50 transition-all duration-300",
          "shadow-sm hover:shadow-xl relative overflow-hidden p-6 sm:p-7 rounded-2xl"
        )}
      >
        <div className="absolute top-0 right-0 w-28 h-28 bg-primary/10 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform" />

        <div>
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="size-14 rounded-2xl bg-secondary/50 border border-border/80 flex items-center justify-center shrink-0 shadow-inner group-hover:border-primary/50 transition-colors">
              {ICONS[index % ICONS.length]}
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
              {item.badge}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-snug">
            {item.title}
          </h3>
          <div className="text-xs sm:text-sm font-mono font-medium text-muted-foreground mt-1 mb-4">
            {item.subtitle}
          </div>
        </div>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-2">
          {item.desc}
        </p>
      </Card>
    </motion.div>
  );
};

const AchievementsSection = () => {
  const items = ACHIEVEMENTS || [];

  return (
    <SectionWrapper id="achievements" className="flex flex-col items-center justify-center py-20">
      <div className="w-full max-w-5xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="achievements"
          title="Achievements"
          desc="Key recognitions, national hackathon leadership, and problem solving."
          className="mb-8 md:mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <AchievementCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AchievementsSection;
