import type { DashboardStats } from "@/lib/types";

/**
 * Sample analytics data for the admin dashboard. In production this would be
 * aggregated from a database (see prisma/schema.prisma) by the
 * /api/admin/stats route.
 */
export function getDashboardStats(): DashboardStats {
  const dailyStats = Array.from({ length: 14 }).map((_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - index));
    const conversions = 320 + Math.round(Math.sin(index / 2) * 80 + index * 12);
    const downloads = Math.round(conversions * (0.7 + (index % 3) * 0.05));
    return {
      date: date.toISOString().slice(0, 10),
      conversions,
      downloads,
    };
  });

  const totalConversions = dailyStats.reduce((sum, d) => sum + d.conversions, 0);
  const totalDownloads = dailyStats.reduce((sum, d) => sum + d.downloads, 0);

  return {
    totalConversions,
    totalDownloads,
    conversionsToday: dailyStats[dailyStats.length - 1].conversions,
    downloadsToday: dailyStats[dailyStats.length - 1].downloads,
    conversionGrowth: 12.4,
    downloadGrowth: 8.1,
    dailyStats,
    platformStats: [
      { platform: "tiktok", conversions: 4820, percentage: 38 },
      { platform: "youtube", conversions: 3650, percentage: 29 },
      { platform: "instagram", conversions: 2540, percentage: 20 },
      { platform: "facebook", conversions: 1690, percentage: 13 },
    ],
    formatStats: [
      { format: "MP4 720p", count: 5210 },
      { format: "MP4 1080p", count: 3180 },
      { format: "MP3 320kbps", count: 2430 },
      { format: "MP4 360p", count: 1140 },
      { format: "MP3 128kbps", count: 740 },
    ],
  };
}
