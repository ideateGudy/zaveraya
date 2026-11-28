import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/hero/HeroSection";
import { OccasionsSection } from "@/components/home/OccasionsSection";
import { WhatWeDoSection } from "@/components/home/WhatWeDoSection";
import { FeaturedStylesSection } from "@/components/home/FeaturedStylesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PricingGuidanceSection } from "@/components/home/PricingGuidanceSection";
import { ScrollVideoSection } from "@/components/showcase/ScrollVideoSection";
import { PastEventsSection } from "@/components/shared/PastEventsSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqSection } from "@/components/shared/FaqSection";
import { CtaBandSection } from "@/components/home/CtaBandSection";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <div>
      <JsonLd data={faqJsonLd} />
      <HeroSection />
      <OccasionsSection />
      <WhatWeDoSection />
      <FeaturedStylesSection />
      <ProcessSection />
      <PricingGuidanceSection />
      <ScrollVideoSection />
      <PastEventsSection />
      <ReviewsSection />
      <FaqSection />
      <CtaBandSection />
    </div>
  );
}
