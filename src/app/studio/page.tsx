import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioClient } from "@/components/studio/StudioClient";

export const metadata: Metadata = {
  title: "Studio & Configurator",
  description:
    "Design your occasion in the ZAVÉRAYA virtual studio — choose palette, florals, lighting and guest layout.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="max-w-2xl mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
          Virtual Studio
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-medium tracking-tight mb-3 text-[color:var(--ink)]">
          What are you celebrating?
        </h1>
        <p className="text-base text-[color:var(--ink-muted)] leading-relaxed">
          Combine an occasion, palette, floral direction, lighting mood, and
          layout—then send your brief straight to our production team on
          WhatsApp.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="min-h-[900px] py-12 text-sm text-[color:var(--ink-muted)]">
            Loading studio…
          </div>
        }
      >
        <StudioClient />
      </Suspense>
    </div>
  );
}
