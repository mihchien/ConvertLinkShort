import { AdsManager } from "@/components/admin/ads-manager";

export default function AdminAdsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Ad Management</h1>
        <p className="text-sm text-muted-foreground">
          Configure Google AdSense or native ad placements across the site.
        </p>
      </div>

      <AdsManager />
    </div>
  );
}
