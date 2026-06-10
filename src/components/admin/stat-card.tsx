import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn, formatNumber } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number;
  growth?: number;
  icon: LucideIcon;
}

export function StatCard({ label, value, growth, icon: Icon }: StatCardProps) {
  const isPositive = (growth ?? 0) >= 0;

  return (
    <Card className="glass-card">
      <CardContent className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight">{formatNumber(value)}</p>
          {growth !== undefined && (
            <p
              className={cn(
                "mt-1 inline-flex items-center gap-1 text-xs font-medium",
                isPositive ? "text-emerald-500" : "text-red-500",
              )}
            >
              {isPositive ? (
                <ArrowUpRight className="size-3.5" />
              ) : (
                <ArrowDownRight className="size-3.5" />
              )}
              {Math.abs(growth)}% vs last period
            </p>
          )}
        </div>
        <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-md shadow-primary/20">
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}
