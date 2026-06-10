"use client";

import { motion } from "framer-motion";
import { Globe2, Lock, Music, Smartphone, Video, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "Fast Conversion",
    description: "Our optimized pipeline processes most links in just a few seconds.",
  },
  {
    icon: Lock,
    title: "Safe & Secure",
    description: "No malware, no pop-ups. Your links and files are never stored.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Works perfectly on phones, tablets and desktops alike.",
  },
  {
    icon: Music,
    title: "High Quality MP3",
    description: "Extract crisp audio at up to 320kbps for music and podcasts.",
  },
  {
    icon: Video,
    title: "HD Video Download",
    description: "Save videos in up to 1080p Full HD without quality loss.",
  },
  {
    icon: Globe2,
    title: "No Registration Required",
    description: "No accounts, no email, no limits. Just paste and convert.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why MediaConvert?</h2>
          <p className="mt-3 text-muted-foreground">
            Everything you need for a smooth, reliable downloading experience.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-md shadow-primary/20">
                <feature.icon className="size-5" />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
