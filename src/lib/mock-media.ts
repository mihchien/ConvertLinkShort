import { getPlaceholderThumbnail } from "@/lib/placeholder";
import { detectPlatform } from "@/lib/platforms";
import type { MediaFormat, MediaInfo, Platform } from "@/lib/types";
import { hashString, pickFromSeed } from "@/lib/utils";

const TITLES: Record<Platform, string[]> = {
  facebook: [
    "Amazing sunset timelapse over the city",
    "Funny cat compilation 2026",
    "Family reunion highlights",
    "DIY home renovation tips",
  ],
  instagram: [
    "Morning routine for productivity",
    "Street food tour in Asia",
    "Quick 30-second workout",
    "Behind the scenes of our photoshoot",
  ],
  tiktok: [
    "POV: when the weekend finally arrives",
    "Easy 3-ingredient dessert recipe",
    "Dance challenge compilation",
    "Life hack you didn't know you needed",
  ],
  youtube: [
    "Complete beginner's guide to Next.js 15",
    "Top 10 travel destinations for 2026",
    "Relaxing lo-fi beats to study to",
    "How modern web apps are built",
  ],
};

const AUTHORS: Record<Platform, string[]> = {
  facebook: ["John Carter", "Maria Nguyen", "Page: Daily Inspiration"],
  instagram: ["@aesthetic.life", "@foodie.travels", "@fitwithme"],
  tiktok: ["@trend.daily", "@quickrecipes", "@dance.crew"],
  youtube: ["TechWithTom", "WanderlustVibes", "ChillBeatsFM"],
};

function buildFormats(platform: Platform, seed: number): MediaFormat[] {
  const sizeBase = 4 + (seed % 12);

  const videoFormats: MediaFormat[] = [
    {
      id: "mp4-360p",
      kind: "video",
      label: "MP4 360p",
      container: "mp4",
      quality: "360p",
      resolution: "640x360",
      fileSize: `${(sizeBase * 0.6).toFixed(1)} MB`,
      hasAudio: true,
    },
    {
      id: "mp4-720p",
      kind: "video",
      label: "MP4 720p HD",
      container: "mp4",
      quality: "720p",
      resolution: "1280x720",
      fileSize: `${(sizeBase * 1.6).toFixed(1)} MB`,
      hasAudio: true,
    },
    {
      id: "mp4-1080p",
      kind: "video",
      label: "MP4 1080p Full HD",
      container: "mp4",
      quality: "1080p",
      resolution: "1920x1080",
      fileSize: `${(sizeBase * 3.2).toFixed(1)} MB`,
      hasAudio: true,
    },
  ];

  const audioFormats: MediaFormat[] = [
    {
      id: "mp3-128",
      kind: "audio",
      label: "MP3 128kbps",
      container: "mp3",
      quality: "128kbps",
      bitrate: "128kbps",
      fileSize: `${(sizeBase * 0.35).toFixed(1)} MB`,
      hasAudio: true,
    },
    {
      id: "mp3-320",
      kind: "audio",
      label: "MP3 320kbps",
      container: "mp3",
      quality: "320kbps",
      bitrate: "320kbps",
      fileSize: `${(sizeBase * 0.85).toFixed(1)} MB`,
      hasAudio: true,
    },
  ];

  if (platform === "tiktok") {
    return [videoFormats[0], videoFormats[1], ...audioFormats];
  }

  return [...videoFormats, ...audioFormats];
}

/**
 * Builds deterministic mock media metadata for a given URL. In production this
 * would be replaced by a call to a media-extraction service (e.g. a yt-dlp
 * powered worker) that returns real title/thumbnail/format data.
 */
export function generateMockMediaInfo(url: string): MediaInfo | null {
  const platform = detectPlatform(url);
  if (!platform) return null;

  const seed = hashString(url);
  const title = pickFromSeed(TITLES[platform], seed);
  const author = pickFromSeed(AUTHORS[platform], Math.floor(seed / 7));
  const duration = 18 + (seed % 280);

  return {
    id: seed.toString(36),
    sourceUrl: url,
    platform,
    title,
    author,
    thumbnail: getPlaceholderThumbnail(seed, platform),
    duration,
    formats: buildFormats(platform, seed),
    createdAt: new Date().toISOString(),
  };
}
