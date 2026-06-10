"use client";

import { motion } from "framer-motion";
import { Music2, ShieldCheck, Sparkles, Video } from "lucide-react";

import { UrlConverterForm } from "@/components/home/url-converter-form";

const BADGES = [
  { icon: Sparkles, label: "100% Free" },
  { icon: ShieldCheck, label: "No Registration" },
  { icon: Video, label: "HD Quality" },
  { icon: Music2, label: "MP3 & MP4" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-gradient-radial-fade pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-gradient-brand opacity-20 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 pt-16 pb-20 text-center sm:px-6 sm:pt-24 sm:pb-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur"
        >
          <Sparkles className="size-4 text-primary" />
          The modern way to save your favorite media
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
        >
          Download Videos &amp; Music{" "}
          <span className="text-gradient">from Social Media</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted-foreground"
        >
          Convert Facebook, Instagram, TikTok and YouTube links into MP3 or MP4 in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10"
        >
          <UrlConverterForm />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {BADGES.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
            >
              <Icon className="size-3.5 text-primary" />
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
