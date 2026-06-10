import type { Platform } from "@/lib/types";

/**
 * In-memory counters layered on top of the seeded sample data in
 * lib/dashboard-data.ts, so the admin dashboard reflects activity that
 * happens during the demo session. Replace with database writes
 * (e.g. a `ConversionEvent` / `DownloadEvent` table — see
 * prisma/schema.prisma) in production.
 */
const runtimeStats = {
  conversions: 0,
  downloads: 0,
  byPlatform: {
    facebook: 0,
    instagram: 0,
    tiktok: 0,
    youtube: 0,
  } as Record<Platform, number>,
  byFormat: {} as Record<string, number>,
};

export function recordConversion(platform: Platform) {
  runtimeStats.conversions += 1;
  runtimeStats.byPlatform[platform] += 1;
}

export function recordDownload(formatLabel: string) {
  runtimeStats.downloads += 1;
  runtimeStats.byFormat[formatLabel] = (runtimeStats.byFormat[formatLabel] ?? 0) + 1;
}

export function getRuntimeStats() {
  return runtimeStats;
}
