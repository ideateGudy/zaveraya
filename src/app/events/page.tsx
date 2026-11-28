import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { events } from "@/data/events";
import { EventsCatalogue } from "@/components/events/EventsCatalogue";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Browse all ZAVÉRAYA event styles — weddings, corporate galas, private dinners, naming ceremonies and memorials.",
  alternates: { canonical: "/events" },
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "ZAVÉRAYA Event Styles",
  numberOfItems: events.length,
  itemListElement: events.map((ev, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: ev.title,
    url: `${siteConfig.url}/events/${ev.slug}`,
  })),
};

export default function EventsPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <JsonLd data={itemListJsonLd} />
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
          <div className="min-h-[1100px] py-12 text-sm text-[color:var(--ink-muted)]">
            Loading catalogue…
          </div>
        }
      >
        <EventsCatalogue />
      </Suspense>
    </div>
  );
}
