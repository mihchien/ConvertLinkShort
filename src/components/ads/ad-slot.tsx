import { cn } from "@/lib/utils";
import type { AdPlacement } from "@/lib/types";

const SIZE_BY_PLACEMENT: Record<AdPlacement, string> = {
  "banner-top": "h-[90px] max-w-3xl",
  "banner-middle": "h-[100px] max-w-4xl",
  "banner-bottom": "h-[90px] max-w-3xl",
  "sidebar-desktop": "h-[600px] max-w-[300px]",
};

const LABEL_BY_PLACEMENT: Record<AdPlacement, string> = {
  "banner-top": "Banner Top — 728x90",
  "banner-middle": "Banner Middle — 970x100",
  "banner-bottom": "Banner Bottom — 728x90",
  "sidebar-desktop": "Sidebar — 300x600",
};

interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
}

/**
 * Placeholder ad slot. Swap the inner div for a Google AdSense `<ins>` tag or
 * a native ad component once AdSense / native ad scripts are configured —
 * see lib/ads-store.ts and /api/admin/ads for slot management.
 */
export function AdSlot({ placement, className }: AdSlotProps) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", className)}>
      <div
        className={cn(
          "mx-auto flex w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 text-xs font-medium text-muted-foreground",
          SIZE_BY_PLACEMENT[placement],
        )}
        data-ad-placement={placement}
      >
        Ad Space — {LABEL_BY_PLACEMENT[placement]}
      </div>
    </div>
  );
}
