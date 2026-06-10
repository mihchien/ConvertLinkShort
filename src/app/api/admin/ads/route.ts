import { NextResponse } from "next/server";

import { getAdSlots, updateAdSlot } from "@/lib/ads-store";
import type { AdProvider } from "@/lib/types";

export const runtime = "nodejs";

const VALID_PROVIDERS: AdProvider[] = ["adsense", "native", "custom"];

function isAdProvider(value: unknown): value is AdProvider {
  return typeof value === "string" && (VALID_PROVIDERS as string[]).includes(value);
}

/** GET /api/admin/ads — list all ad slots and their performance. */
export async function GET() {
  return NextResponse.json({ success: true, data: getAdSlots() });
}

/**
 * PATCH /api/admin/ads
 * Body: { id: string, enabled?: boolean, code?: string, provider?: string }
 *
 * Updates an ad slot's configuration. Backed by an in-memory store for the
 * demo — replace with a database write (`AdSlot` table) in production.
 */
export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.id !== "string") {
    return NextResponse.json({ success: false, error: "Missing 'id' field." }, { status: 400 });
  }

  const updated = updateAdSlot(body.id, {
    ...(typeof body.enabled === "boolean" ? { enabled: body.enabled } : {}),
    ...(typeof body.code === "string" ? { code: body.code } : {}),
    ...(isAdProvider(body.provider) ? { provider: body.provider } : {}),
  });

  if (!updated) {
    return NextResponse.json({ success: false, error: "Ad slot not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: updated });
}
