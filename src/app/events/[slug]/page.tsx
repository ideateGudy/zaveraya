import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EVENT_TYPE_META, siteConfig } from "@/config/site";
import { events } from "@/data/events";
import { getEventBySlug } from "@/lib/events";
import { EventDetailClient } from "@/components/events/EventDetailClient";
import { JsonLd } from "@/components/seo/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return events.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  const lead = event.images["stage-focal"][0];
  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: event.title,
      description: event.summary,
      images: lead ? [{ url: lead.src, width: lead.width, height: lead.height, alt: lead.alt }] : undefined,
    },
  };
}

async function EventDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const related = events
    .filter((item) => item.eventType === event.eventType && item.slug !== event.slug)
    .slice(0, 3);

  const typeMeta = EVENT_TYPE_META[event.eventType];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Events",
        item: `${siteConfig.url}/events`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: typeMeta.label,
        item: `${siteConfig.url}/events?type=${event.eventType}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: event.title,
        item: `${siteConfig.url}/events/${event.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <EventDetailClient event={event} related={related} />
    </>
  );
}

export default function EventDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="pt-28 px-4 py-16 max-w-7xl mx-auto">Loading style…</div>}>
      <EventDetailContent params={params} />
    </Suspense>
  );
}
