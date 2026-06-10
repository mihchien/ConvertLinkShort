"use client";

import { BarChart3, Download, LayoutDashboard, Megaphone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/ads", label: "Ad Management", icon: Megaphone },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-border/60 lg:w-60 lg:border-r">
      <div className="flex items-center gap-2 px-4 py-5 lg:px-6">
        <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-brand text-white">
          <BarChart3 className="size-5" />
        </span>
        <div>
          <p className="text-sm font-semibold leading-none">Admin Panel</p>
          <p className="mt-1 text-xs text-muted-foreground">MediaConvert</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-3">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Download className="size-4" />
          Back to site
        </Link>
      </nav>
    </aside>
  );
}
