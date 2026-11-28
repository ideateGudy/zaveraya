import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/hero/HeroSection";
import { OccasionsSection } from "@/components/home/OccasionsSection";
import { WhatWeDoSection } from "@/components/home/WhatWeDoSection";
import { FeaturedStylesSection } from "@/components/home/FeaturedStylesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ScrollVideoSection } from "@/components/showcase/ScrollVideoSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { PricingGuidanceSection } from "@/components/home/PricingGuidanceSection";

export const metadata: Metadata = {
  title: siteConfig.brandName,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <OccasionsSection />
      <WhatWeDoSection />
      <FeaturedStylesSection />
      <ProcessSection />
      <ScrollVideoSection />
      <ReviewsSection />
      <PricingGuidanceSection />
    </div>
  );
}
