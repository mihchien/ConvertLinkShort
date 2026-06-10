import type { Metadata } from "next";
import { Suspense } from "react";

import { AdSlot } from "@/components/ads/ad-slot";
import { ResultSkeleton } from "@/components/result/result-skeleton";
import { ResultView } from "@/components/result/result-view";

export const metadata: Metadata = {
  title: "Download Result",
  description: "Preview your media and choose an MP3 or MP4 format to download.",
  robots: { index: false, follow: false },
};

export default function ResultPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-8">
        <div>
          <Suspense fallback={<ResultSkeleton />}>
            <ResultView />
          </Suspense>
          <div className="mt-10">
            <AdSlot placement="banner-bottom" className="px-0" />
          </div>
        </div>
        <aside className="mt-10 hidden lg:mt-0 lg:block">
          <div className="sticky top-24">
            <AdSlot placement="sidebar-desktop" className="px-0" />
          </div>
        </aside>
      </div>
    </div>
  );
}
