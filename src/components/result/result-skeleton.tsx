import { Skeleton } from "@/components/ui/skeleton";

export function ResultSkeleton() {
  return (
    <div className="glass-card mx-auto max-w-3xl rounded-2xl p-6 sm:p-8">
      <div className="grid gap-6 sm:grid-cols-[240px_1fr]">
        <Skeleton className="aspect-video w-full rounded-xl sm:aspect-square" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-20 rounded-full" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <Skeleton className="h-9 w-64 rounded-full" />
        <Skeleton className="h-16 w-full rounded-xl" />
        <Skeleton className="h-16 w-full rounded-xl" />
        <Skeleton className="h-16 w-full rounded-xl" />
      </div>
    </div>
  );
}
