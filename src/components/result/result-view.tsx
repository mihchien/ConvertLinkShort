"use client";

import { motion } from "framer-motion";
import { AlertCircle, Clock, Link2, User } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { FormatList } from "@/components/result/format-list";
import { ResultSkeleton } from "@/components/result/result-skeleton";
import { Badge } from "@/components/ui/badge";
import { UrlConverterForm } from "@/components/home/url-converter-form";
import { PLATFORMS } from "@/lib/platforms";
import type { AnalyzeResponse, MediaInfo } from "@/lib/types";
import { formatDuration } from "@/lib/utils";

export function ResultView() {
  const searchParams = useSearchParams();
  const url = searchParams.get("url") ?? "";

  const [media, setMedia] = useState<MediaInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) {
      setError("No URL provided. Please go back and paste a link.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    })
      .then((res) => res.json() as Promise<AnalyzeResponse>)
      .then((json) => {
        if (cancelled) return;
        if (json.success && json.data) {
          setMedia(json.data);
        } else {
          setError(json.error ?? "Something went wrong while analyzing this link.");
        }
      })
      .catch(() => {
        if (!cancelled) setError("Network error. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  if (loading) {
    return <ResultSkeleton />;
  }

  if (error || !media) {
    return (
      <div className="glass-card mx-auto max-w-xl rounded-2xl p-8 text-center">
        <AlertCircle className="mx-auto size-10 text-destructive" />
        <h2 className="mt-4 text-xl font-semibold">Couldn&apos;t process this link</h2>
        <p className="mt-2 text-sm text-muted-foreground">{error}</p>
        <div className="mt-6">
          <UrlConverterForm />
        </div>
      </div>
    );
  }

  const platformMeta = PLATFORMS[media.platform];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card mx-auto max-w-3xl rounded-2xl p-6 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-[240px_1fr]">
        <div className="relative aspect-video overflow-hidden rounded-xl sm:aspect-square">
          <Image
            src={media.thumbnail}
            alt={media.title}
            fill
            unoptimized
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center space-y-3">
          <Badge
            className="w-fit text-white"
            style={{ backgroundColor: platformMeta.color }}
          >
            {platformMeta.name}
          </Badge>
          <h1 className="text-xl font-bold leading-snug sm:text-2xl">{media.title}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <User className="size-4" /> {media.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" /> {formatDuration(media.duration)}
            </span>
          </div>
          <a
            href={media.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full items-center gap-1.5 truncate text-xs text-muted-foreground underline-offset-2 hover:underline"
          >
            <Link2 className="size-3.5 shrink-0" />
            <span className="truncate">{media.sourceUrl}</span>
          </a>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
          Choose a format to download
        </h2>
        <FormatList sourceUrl={media.sourceUrl} formats={media.formats} />
      </div>
    </motion.div>
  );
}
