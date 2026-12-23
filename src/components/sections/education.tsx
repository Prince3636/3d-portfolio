"use client";

import React from "react";
import { EDUCATION, EducationItem } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card } from "@/components/ui/card";
import { Calendar, Award } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const EducationCard = ({ item, index }: { item: EducationItem; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card text-card-foreground border-border",
          "hover:border-primary/50 transition-all duration-300",
          "shadow-sm hover:shadow-xl p-6 sm:p-8 rounded-2xl"
        )}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            {/* Logo Badge prominent, balanced & strictly constrained */}
            <div
              className="rounded-2xl border border-border/80 bg-secondary/40 p-2.5 flex items-center justify-center shrink-0 overflow-hidden shadow-sm"
              style={{ width: 72, height: 72, minWidth: 72, minHeight: 72, maxWidth: 72, maxHeight: 72 }}
            >
              <img
                src={item.logo}
                alt={item.school}
                className="object-contain"
                style={{ width: 52, height: 52, maxWidth: 52, maxHeight: 52 }}
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
                {item.degree}
              </h3>
              <p className="text-sm sm:text-base font-medium text-muted-foreground mt-1">
                {item.school}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono px-3.5 py-1.5 rounded-full bg-secondary/70 border border-border/80 text-foreground">
              <Calendar className="size-4 text-muted-foreground" />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Award className="size-4" />
              {item.grade}
            </span>
          </div>
        </div>

        <p className="mt-4 text-base text-muted-foreground leading-relaxed">
          {item.description}
        </p>
      </Card>
    </motion.div>
  );
};

const EducationSection = () => {
  const items = EDUCATION || [];

  return (
    <SectionWrapper id="education" className="flex flex-col items-center justify-center py-20">
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="education"
          title="Education"
          desc="Academic background and engineering foundations."
          className="mb-8 md:mb-12"
        />

        <div className="flex flex-col gap-5 sm:gap-6">
          {items.map((item, index) => (
            <EducationCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default EducationSection;
