import type { Metadata } from "next";
import { Globe2, ShieldCheck, Sparkles, Zap } from "lucide-react";

const VALUES = [
  {
    icon: Zap,
    title: "Speed",
    description: "Built on a modern, optimized stack so conversions complete in seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    description: "No malware, no intrusive pop-ups, and your links are never stored.",
  },
  {
    icon: Globe2,
    title: "Accessibility",
    description: "Free to use on any device, with no account or installation required.",
  },
  {
    icon: Sparkles,
    title: "Simplicity",
    description: "A clean, modern interface focused on getting you your file quickly.",
  },
];

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about MediaConvert and what we stand for.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          About <span className="text-gradient">MediaConvert</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          MediaConvert is a free online tool that helps you save videos and audio from
          Facebook, Instagram, TikTok, and YouTube as MP4 or MP3 files — quickly, safely, and
          without registration.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {VALUES.map((value) => (
          <div key={value.title} className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-md shadow-primary/20">
              <value.icon className="size-5" />
            </div>
            <h3 className="text-lg font-semibold">{value.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{value.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">Our Mission</h2>
        <p>
          We believe that saving content you have the right to access — your own posts, public
          domain media, or content shared with permission — should be simple and free of
          friction. MediaConvert focuses on a clean experience: paste a link, preview the
          media, and choose your preferred format.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Responsible Use</h2>
        <p>
          We do not encourage or condone downloading copyrighted material without
          authorization. Please review our{" "}
          <a href="/terms-of-service" className="underline underline-offset-2">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/dmca" className="underline underline-offset-2">
            DMCA Policy
          </a>{" "}
          for more information.
        </p>
      </div>
    </div>
  );
}
