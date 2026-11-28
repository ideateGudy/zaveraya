import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { events } from "@/data/events";
import { getEventBySlug } from "@/lib/events";
import { EventDetailClient } from "@/components/events/EventDetailClient";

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
  return {
    title: event.title,
    description: event.summary,
  };
}

async function EventDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const related = events
    .filter((item) => item.eventType === event.eventType && item.slug !== event.slug)
    .slice(0, 3);

  return <EventDetailClient event={event} related={related} />;
}

export default function EventDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="pt-28 px-4 py-16 max-w-7xl mx-auto">Loading style…</div>}>
      <EventDetailContent params={params} />
    </Suspense>
  );
}
