import { NextResponse } from "next/server";

import { getDashboardStats } from "@/lib/dashboard-data";
import { getRuntimeStats } from "@/lib/stats-store";

export const runtime = "nodejs";

/**
 * GET /api/admin/stats
 *
 * Returns aggregated analytics for the admin dashboard: totals, daily
 * trends, platform breakdown and format breakdown. Backed by seeded sample
 * data merged with in-session counters — replace with real aggregation
 * queries against the `ConversionEvent` / `DownloadEvent` tables in
 * production.
 */
export async function GET() {
  const stats = getDashboardStats();
  const runtime = getRuntimeStats();

  return NextResponse.json({
    success: true,
    data: {
      ...stats,
      totalConversions: stats.totalConversions + runtime.conversions,
      totalDownloads: stats.totalDownloads + runtime.downloads,
      conversionsToday: stats.conversionsToday + runtime.conversions,
      downloadsToday: stats.downloadsToday + runtime.downloads,
    },
  });
}
