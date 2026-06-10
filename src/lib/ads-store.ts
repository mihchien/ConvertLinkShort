import type { AdSlot } from "@/lib/types";

/**
 * In-memory ad slot store for the demo admin dashboard. Replace with a
 * database-backed table (see prisma/schema.prisma `AdSlot` model) in
 * production — module-level state resets on server restart / cold start.
 */
const adSlots: AdSlot[] = [
  {
    id: "banner-top",
    name: "Top Banner",
    placement: "banner-top",
    provider: "adsense",
    code: "<!-- AdSense banner-top unit -->",
    enabled: true,
    impressions: 18420,
    clicks: 312,
  },
  {
    id: "banner-middle",
    name: "Middle Banner (between steps)",
    placement: "banner-middle",
    provider: "adsense",
    code: "<!-- AdSense banner-middle unit -->",
    enabled: true,
    impressions: 14210,
    clicks: 198,
  },
  {
    id: "banner-bottom",
    name: "Bottom Banner",
    placement: "banner-bottom",
    provider: "native",
    code: "<!-- Native ads banner-bottom unit -->",
    enabled: false,
    impressions: 9050,
    clicks: 84,
  },
  {
    id: "sidebar-desktop",
    name: "Desktop Sidebar",
    placement: "sidebar-desktop",
    provider: "adsense",
    code: "<!-- AdSense sidebar-desktop unit -->",
    enabled: true,
    impressions: 11230,
    clicks: 145,
  },
];

export function getAdSlots(): AdSlot[] {
  return adSlots;
}

export function getAdSlot(id: string): AdSlot | undefined {
  return adSlots.find((slot) => slot.id === id);
}

export function updateAdSlot(id: string, patch: Partial<AdSlot>): AdSlot | undefined {
  const slot = getAdSlot(id);
  if (!slot) return undefined;
  Object.assign(slot, patch);
  return slot;
}
