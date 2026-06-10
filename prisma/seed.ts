/**
 * Seed script for the optional Prisma database.
 * Run with: npx prisma db seed
 *
 * Populates ad slots and a handful of sample media requests / download
 * events so the admin dashboard has data to display when running against a
 * real database instead of the built-in in-memory sample data.
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const AD_SLOTS = [
  { name: "Top Banner", placement: "BANNER_TOP", provider: "ADSENSE", enabled: true, impressions: 18420, clicks: 312 },
  { name: "Middle Banner (between steps)", placement: "BANNER_MIDDLE", provider: "ADSENSE", enabled: true, impressions: 14210, clicks: 198 },
  { name: "Bottom Banner", placement: "BANNER_BOTTOM", provider: "NATIVE", enabled: false, impressions: 9050, clicks: 84 },
  { name: "Desktop Sidebar", placement: "SIDEBAR_DESKTOP", provider: "ADSENSE", enabled: true, impressions: 11230, clicks: 145 },
] as const;

const SAMPLE_REQUESTS = [
  {
    sourceUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    platform: "YOUTUBE",
    title: "Complete beginner's guide to Next.js 15",
    author: "TechWithTom",
    thumbnail: "/sample/youtube-thumb.svg",
    duration: 612,
    formats: [
      { formatId: "mp4-720p", formatLabel: "MP4 720p HD", kind: "VIDEO", container: "mp4", quality: "720p" },
      { formatId: "mp3-320", formatLabel: "MP3 320kbps", kind: "AUDIO", container: "mp3", quality: "320kbps" },
    ],
  },
  {
    sourceUrl: "https://www.tiktok.com/@trend.daily/video/123456",
    platform: "TIKTOK",
    title: "POV: when the weekend finally arrives",
    author: "@trend.daily",
    thumbnail: "/sample/tiktok-thumb.svg",
    duration: 32,
    formats: [{ formatId: "mp4-720p", formatLabel: "MP4 720p HD", kind: "VIDEO", container: "mp4", quality: "720p" }],
  },
  {
    sourceUrl: "https://www.instagram.com/reel/Cabc123/",
    platform: "INSTAGRAM",
    title: "Quick 30-second workout",
    author: "@fitwithme",
    thumbnail: "/sample/instagram-thumb.svg",
    duration: 31,
    formats: [{ formatId: "mp4-1080p", formatLabel: "MP4 1080p Full HD", kind: "VIDEO", container: "mp4", quality: "1080p" }],
  },
] as const;

async function main() {
  for (const slot of AD_SLOTS) {
    await prisma.adSlot.upsert({
      where: { placement: slot.placement },
      update: slot,
      create: slot,
    });
  }

  for (const request of SAMPLE_REQUESTS) {
    const { formats, ...data } = request;
    await prisma.mediaRequest.create({
      data: {
        ...data,
        downloads: { create: formats.map((f) => ({ ...f })) },
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
