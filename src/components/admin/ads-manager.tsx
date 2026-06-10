"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { AdProvider, AdSlot } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

const PLACEMENT_LABELS: Record<AdSlot["placement"], string> = {
  "banner-top": "Banner Top",
  "banner-middle": "Banner Middle",
  "banner-bottom": "Banner Bottom",
  "sidebar-desktop": "Sidebar Desktop",
};

export function AdsManager() {
  const [slots, setSlots] = useState<AdSlot[] | null>(null);

  useEffect(() => {
    fetch("/api/admin/ads")
      .then((res) => res.json())
      .then((json) => setSlots(json.data ?? []));
  }, []);

  async function patchSlot(id: string, patch: Partial<AdSlot>) {
    setSlots((prev) =>
      prev ? prev.map((slot) => (slot.id === id ? { ...slot, ...patch } : slot)) : prev,
    );

    const res = await fetch("/api/admin/ads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });

    if (!res.ok) {
      toast.error("Failed to update ad slot.");
      return;
    }

    toast.success("Ad slot updated.");
  }

  if (!slots) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {slots.map((slot) => {
        const ctr = slot.impressions > 0 ? (slot.clicks / slot.impressions) * 100 : 0;

        return (
          <Card key={slot.id} className="glass-card">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle className="text-base">{slot.name}</CardTitle>
                <Badge variant="secondary" className="mt-1.5">
                  {PLACEMENT_LABELS[slot.placement]}
                </Badge>
              </div>
              <Switch
                checked={slot.enabled}
                onCheckedChange={(checked) => patchSlot(slot.id, { enabled: checked })}
                aria-label={`Toggle ${slot.name}`}
              />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-muted/50 p-2">
                  <p className="text-xs text-muted-foreground">Impressions</p>
                  <p className="text-sm font-semibold">{formatNumber(slot.impressions)}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-2">
                  <p className="text-xs text-muted-foreground">Clicks</p>
                  <p className="text-sm font-semibold">{formatNumber(slot.clicks)}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-2">
                  <p className="text-xs text-muted-foreground">CTR</p>
                  <p className="text-sm font-semibold">{ctr.toFixed(2)}%</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Provider</label>
                <Select
                  value={slot.provider}
                  onValueChange={(value) => patchSlot(slot.id, { provider: value as AdProvider })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="adsense">Google AdSense</SelectItem>
                    <SelectItem value="native">Native Ads</SelectItem>
                    <SelectItem value="custom">Custom Code</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Ad Code / Snippet</label>
                <Textarea
                  defaultValue={slot.code}
                  rows={3}
                  className="font-mono text-xs"
                  onBlur={(event) => patchSlot(slot.id, { code: event.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
