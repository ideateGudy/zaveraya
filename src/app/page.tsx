import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/hero/HeroSection";
import { OccasionsSection } from "@/components/home/OccasionsSection";
import { WhatWeDoSection } from "@/components/home/WhatWeDoSection";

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
    </div>
  );
}
