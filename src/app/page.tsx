import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/hero/HeroSection";

export const metadata: Metadata = {
  title: siteConfig.brandName,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* Marker for hero scroll cue target — populated at T7 */}
      <section
        data-hero-next
        className="py-24 px-4 text-center"
        aria-label="Coming soon"
      >
        <p className="text-sm text-[color:var(--text-secondary)]">
          More sections coming soon — building in progress (T7+).
        </p>
      </section>
    </div>
  );
}
