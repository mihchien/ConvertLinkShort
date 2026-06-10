import { Download, RefreshCcw, TrendingUp, Users } from "lucide-react";

import { ConversionsLineChart } from "@/components/admin/charts/conversions-line-chart";
import { FormatBarChart } from "@/components/admin/charts/format-bar-chart";
import { PlatformPieChart } from "@/components/admin/charts/platform-pie-chart";
import { StatCard } from "@/components/admin/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardStats } from "@/lib/dashboard-data";
import { getRuntimeStats } from "@/lib/stats-store";

export default function AdminDashboardPage() {
  const stats = getDashboardStats();
  const runtime = getRuntimeStats();

  const totalConversions = stats.totalConversions + runtime.conversions;
  const totalDownloads = stats.totalDownloads + runtime.downloads;
  const conversionsToday = stats.conversionsToday + runtime.conversions;
  const downloadsToday = stats.downloadsToday + runtime.downloads;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground">
          Conversion and download analytics across all platforms.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Conversions"
          value={totalConversions}
          growth={stats.conversionGrowth}
          icon={RefreshCcw}
        />
        <StatCard
          label="Total Downloads"
          value={totalDownloads}
          growth={stats.downloadGrowth}
          icon={Download}
        />
        <StatCard label="Conversions Today" value={conversionsToday} icon={TrendingUp} />
        <StatCard label="Downloads Today" value={downloadsToday} icon={Users} />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Conversions &amp; Downloads (last 14 days)</CardTitle>
        </CardHeader>
        <CardContent>
          <ConversionsLineChart data={stats.dailyStats} />
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Popular Platforms</CardTitle>
          </CardHeader>
          <CardContent>
            <PlatformPieChart data={stats.platformStats} />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Downloads by Format</CardTitle>
          </CardHeader>
          <CardContent>
            <FormatBarChart data={stats.formatStats} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
