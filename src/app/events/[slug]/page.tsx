import type { Metadata } from "next";
import { getEventBySlug } from "@/lib/events";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  return {
    title: event.title,
    description: event.description[0],
  };
}

async function EventDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
      <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-4">
        {event.title}
      </h1>
      <p className="text-[color:var(--text-secondary)] max-w-xl mb-6">
        {event.description[0]}
      </p>
      <p className="text-sm text-[color:var(--text-secondary)]">
        Full event detail page coming at T11.
      </p>
    </div>
  );
}

export default function EventDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="pt-24 px-4 py-16">Loading…</div>}>
      <EventDetailContent params={params} />
    </Suspense>
  );
}
