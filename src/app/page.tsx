import { AdSlot } from "@/components/ads/ad-slot";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { SupportedPlatforms } from "@/components/home/supported-platforms";

export default function Home() {
  return (
    <>
      <AdSlot placement="banner-top" className="pt-4" />
      <Hero />
      <SupportedPlatforms />
      <AdSlot placement="banner-middle" />
      <Features />
      <HowItWorks />
      <AdSlot placement="banner-bottom" className="pb-12" />
    </>
  );
}
