import type { Metadata } from "next";
import { Suspense } from "react";
import { EventsCatalogue } from "@/components/events/EventsCatalogue";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Browse all ZAVÉRAYA event styles — weddings, corporate galas, private dinners, naming ceremonies and memorials.",
};

export default function EventsPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
          Style catalogue
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-medium tracking-tight mb-4 text-[color:var(--ink)]">
          Event Styles
        </h1>
        <p className="text-base text-[color:var(--ink-muted)] leading-relaxed">
          Explore our curated room concepts across weddings, corporate
          evenings, private dinners, milestones, and memorials. Every style is
          tailored to your guest count and venue.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-sm text-[color:var(--ink-muted)]">
            Loading catalogue…
          </div>
        }
      >
        <EventsCatalogue />
      </Suspense>
    </div>
  );
}
