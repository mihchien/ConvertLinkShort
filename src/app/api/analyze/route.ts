import { NextResponse } from "next/server";

import { generateMockMediaInfo } from "@/lib/mock-media";
import { isValidUrl } from "@/lib/platforms";
import { recordConversion } from "@/lib/stats-store";
import type { AnalyzeResponse } from "@/lib/types";

export const runtime = "nodejs";

/**
 * POST /api/analyze
 * Body: { url: string }
 *
 * Detects the platform, validates the URL, and returns media metadata
 * (title, thumbnail, duration, available formats). This implementation
 * returns deterministic mock data — in production, replace
 * `generateMockMediaInfo` with a call to a media-extraction service
 * (e.g. a queue-backed worker running yt-dlp) and cache the result.
 */
export async function POST(request: Request) {
  let body: { url?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json<AnalyzeResponse>(
      { success: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const url = typeof body.url === "string" ? body.url.trim() : "";

  if (!url) {
    return NextResponse.json<AnalyzeResponse>(
      { success: false, error: "Missing 'url' field." },
      { status: 400 },
    );
  }

  if (!isValidUrl(url)) {
    return NextResponse.json<AnalyzeResponse>(
      { success: false, error: "The provided value is not a valid URL." },
      { status: 422 },
    );
  }

  const media = generateMockMediaInfo(url);

  if (!media) {
    return NextResponse.json<AnalyzeResponse>(
      {
        success: false,
        error: "Unsupported link. Please use a Facebook, Instagram, TikTok or YouTube URL.",
      },
      { status: 422 },
    );
  }

  recordConversion(media.platform);

  return NextResponse.json<AnalyzeResponse>({ success: true, data: media });
}
