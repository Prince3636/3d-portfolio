"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Mail, MessageCircle, Linkedin, Github, Send } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto py-20 px-4">
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        }
        desc="Feel free to reach out for full-time roles, freelance, or inquiries."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 z-[20] relative">
        {/* Left Column: Direct Connect & Info */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-display text-foreground">
              Get In Touch
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              I am actively looking for full-stack, frontend, or mobile engineering roles.
              Whether you have a question, an opportunity, or just want to discuss a project, my inbox is always open!
            </p>
          </div>

          <div className="space-y-3">
            <Link
              href={`mailto:${config.email}`}
              className="flex items-center gap-3.5 p-3.5 rounded-xl border border-border bg-card/60 hover:bg-secondary/40 hover:border-primary/40 transition-colors backdrop-blur-sm group"
            >
              <div className="size-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="size-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">Direct Email</div>
                <div className="text-sm font-medium text-foreground truncate">{config.email}</div>
              </div>
            </Link>

            <Link
              href="https://wa.me/917015708661?text=Hi%20Prince,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
              target="_blank"
              className="flex items-center gap-3.5 p-3.5 rounded-xl border border-border bg-card/60 hover:bg-secondary/40 hover:border-emerald-500/40 transition-colors backdrop-blur-sm group"
            >
              <div className="size-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                <MessageCircle className="size-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">WhatsApp Quick Chat</div>
                <div className="text-sm font-medium text-foreground">Message on WhatsApp</div>
              </div>
            </Link>

            <div className="flex gap-3 pt-2">
              <Link href={config.social.linkedin} target="_blank" className="flex-1">
                <Button variant="outline" className="w-full flex items-center gap-2 justify-center">
                  <Linkedin className="size-4" />
                  <span>LinkedIn</span>
                </Button>
              </Link>
              <Link href={config.social.github} target="_blank" className="flex-1">
                <Button variant="outline" className="w-full flex items-center gap-2 justify-center">
                  <Github className="size-4" />
                  <span>GitHub</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <Card className="bg-card/70 border-border backdrop-blur-md rounded-2xl shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold flex items-center gap-2">
                <Send className="size-5 text-primary" />
                Drop a Message
              </CardTitle>
              <CardDescription>
                Fill out the form below and I&apos;ll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
