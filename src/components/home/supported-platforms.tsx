"use client";

import { motion } from "framer-motion";
import { Music2, Video } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/icons/brand-icons";
import { PLATFORM_LIST } from "@/lib/platforms";

const ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
};

export function SupportedPlatforms() {
  return (
    <section id="platforms" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Supported Platforms</h2>
        <p className="mt-3 text-muted-foreground">
          Paste a link from any of these platforms and get started instantly.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORM_LIST.map((platform, index) => {
          const Icon = ICONS[platform.id];
          return (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <Card className="glass-card group h-full overflow-hidden transition-transform hover:-translate-y-1">
                <CardHeader>
                  <div
                    className="flex size-12 items-center justify-center rounded-xl text-white shadow-md transition-transform group-hover:scale-110"
                    style={{ backgroundColor: platform.color }}
                  >
                    <Icon className="size-6" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{platform.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{platform.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {platform.supportsMp4 && (
                      <Badge variant="secondary" className="gap-1">
                        <Video className="size-3" /> MP4
                      </Badge>
                    )}
                    {platform.supportsMp3 && (
                      <Badge variant="secondary" className="gap-1">
                        <Music2 className="size-3" /> MP3
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
