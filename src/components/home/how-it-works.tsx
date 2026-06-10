"use client";

import { motion } from "framer-motion";
import { ClipboardPaste, Download, ListMusic, Search } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardPaste,
    title: "Paste the link",
    description: "Copy a video URL from Facebook, Instagram, TikTok or YouTube and paste it above.",
  },
  {
    icon: Search,
    title: "We analyze it",
    description: "Our API fetches the title, thumbnail, duration and platform information.",
  },
  {
    icon: ListMusic,
    title: "Choose a format",
    description: "Pick from MP4 360p/720p/1080p video or MP3 128kbps/320kbps audio.",
  },
  {
    icon: Download,
    title: "Download instantly",
    description: "Click download and save the file directly to your device.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How It Works</h2>
        <p className="mt-3 text-muted-foreground">Four simple steps to get your media file.</p>
      </div>

      <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute top-7 right-0 left-0 hidden h-px bg-border lg:block" />
        {STEPS.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative z-10 flex size-14 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-lg shadow-primary/25">
              <step.icon className="size-6" />
              <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full border border-border bg-background text-xs font-bold text-foreground">
                {index + 1}
              </span>
            </div>
            <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
            <p className="mt-1.5 max-w-xs text-sm text-muted-foreground">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
