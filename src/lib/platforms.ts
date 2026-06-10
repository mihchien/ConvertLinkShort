import type { Platform, PlatformMeta } from "@/lib/types";

export const PLATFORMS: Record<Platform, PlatformMeta> = {
  facebook: {
    id: "facebook",
    name: "Facebook",
    description: "Download videos and reels from Facebook posts, pages, and groups.",
    color: "#1877F2",
    supportsMp3: true,
    supportsMp4: true,
    urlPatterns: [/facebook\.com/i, /fb\.watch/i],
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    description: "Save reels, posts, stories, and IGTV videos in original quality.",
    color: "#E4405F",
    supportsMp3: true,
    supportsMp4: true,
    urlPatterns: [/instagram\.com/i, /instagr\.am/i],
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    description: "Download TikTok videos without watermark, plus extract audio.",
    color: "#000000",
    supportsMp3: true,
    supportsMp4: true,
    urlPatterns: [/tiktok\.com/i, /vm\.tiktok\.com/i],
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    description: "Convert YouTube videos and shorts to MP4 or extract MP3 audio.",
    color: "#FF0000",
    supportsMp3: true,
    supportsMp4: true,
    urlPatterns: [/youtube\.com/i, /youtu\.be/i, /music\.youtube\.com/i],
  },
};

export const PLATFORM_LIST = Object.values(PLATFORMS);

export function detectPlatform(url: string): Platform | null {
  for (const platform of PLATFORM_LIST) {
    if (platform.urlPatterns.some((pattern) => pattern.test(url))) {
      return platform.id;
    }
  }
  return null;
}

export function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
