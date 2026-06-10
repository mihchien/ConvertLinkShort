"use client";

import { Download, Music2, Video } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MediaFormat } from "@/lib/types";

interface FormatListProps {
  sourceUrl: string;
  formats: MediaFormat[];
}

function FormatRow({ sourceUrl, format }: { sourceUrl: string; format: MediaFormat }) {
  const href = `/api/download?url=${encodeURIComponent(sourceUrl)}&format=${format.id}`;

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card/60 p-4 transition-colors hover:border-primary/40">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-brand text-white">
          {format.kind === "video" ? <Video className="size-5" /> : <Music2 className="size-5" />}
        </div>
        <div>
          <p className="font-medium leading-tight">{format.label}</p>
          <p className="text-xs text-muted-foreground">
            {format.resolution ?? format.bitrate} · {format.fileSize}
          </p>
        </div>
      </div>
      <Button
        asChild
        size="sm"
        className="rounded-full bg-gradient-brand text-white hover:opacity-90"
        onClick={() => toast.success(`Preparing ${format.label} download…`)}
      >
        <a href={href} download>
          <Download className="size-4" />
          Download
        </a>
      </Button>
    </div>
  );
}

export function FormatList({ sourceUrl, formats }: FormatListProps) {
  const videoFormats = formats.filter((f) => f.kind === "video");
  const audioFormats = formats.filter((f) => f.kind === "audio");

  return (
    <Tabs defaultValue="video" className="w-full">
      <TabsList className="rounded-full">
        <TabsTrigger value="video" className="gap-1.5 rounded-full">
          <Video className="size-4" /> Video
          <Badge variant="secondary" className="ml-1">
            {videoFormats.length}
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="audio" className="gap-1.5 rounded-full">
          <Music2 className="size-4" /> Audio
          <Badge variant="secondary" className="ml-1">
            {audioFormats.length}
          </Badge>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="video" className="mt-4 space-y-3">
        {videoFormats.map((format) => (
          <FormatRow key={format.id} sourceUrl={sourceUrl} format={format} />
        ))}
      </TabsContent>

      <TabsContent value="audio" className="mt-4 space-y-3">
        {audioFormats.map((format) => (
          <FormatRow key={format.id} sourceUrl={sourceUrl} format={format} />
        ))}
      </TabsContent>
    </Tabs>
  );
}
